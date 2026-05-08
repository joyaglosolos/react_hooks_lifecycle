import React, { useState, useEffect, createContext, useContext } from 'react';
import './App.css';

// ============================================================================
// CONTEXT API - For sharing theme (light/dark) across all components
// ============================================================================
const ThemeContext = createContext();

// Theme Provider - provides theme state to all child components
function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ============================================================================
// CUSTOM HOOK - Encapsulates movie search logic
// ============================================================================
function useMovieSearch(query) {
  // useState: Store movie data, loading state, and error state
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // useEffect: Fetch movies when query changes
  useEffect(() => {
    // If no query, don't fetch
    if (!query.trim()) return;

    // Cleanup: Create AbortController to cancel request if query changes
    const controller = new AbortController();
    const signal = controller.signal;

    // Set loading state
    setLoading(true);
    setError(null);

    // Fetch data from API
    fetch(`https://omdbapi.com/?apikey=4a93a95b&s=${query}`, { signal })
      .then(response => response.json())
      .then(data => {
        // Cleanup: Check if request was aborted
        if (signal.aborted) return;
        
        if (data.Response === "True") {
          setMovies(data.Search || []);
        } else {
          setError(data.Error || "No movies found");
          setMovies([]);
        }
        setLoading(false);
      })
      .catch(err => {
        // Cleanup: Handle aborted requests gracefully
        if (signal.aborted) return;
        setError(err.message);
        setLoading(false);
      });

    // Cleanup: Cancel the request when component unmounts or query changes
    return () => controller.abort();
  }, [query]);

  // Return hook results
  return { movies, loading, error };
}

// ============================================================================
// COMPONENT: SearchBar - Input for searching movies
// ============================================================================
// Custom Hook: useDebounce - Delays value changes
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: Clear timeout if value changes before delay
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('alien'); // useState: Store search input
  
  // useDebounce: Wait 500ms after user stops typing before searching
  const debouncedQuery = useDebounce(query, 500);

  // useEffect: Trigger search when debounced query changes
  useEffect(() => {
    if (debouncedQuery.trim()) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)} // useState: Update on typing
        placeholder="Search for movies... (auto-search after 500ms)"
      />
    </div>
  );
}

// ============================================================================
// COMPONENT: ThemeToggle - Button to switch between light/dark theme
// ============================================================================
function ThemeToggle() {
  // Context API: Consume theme context
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

// ============================================================================
// COMPONENT: MovieCard - Displays individual movie poster and details
// ============================================================================
function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img 
        src={movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/300x450'} 
        alt={movie.Title}
      />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year} • {movie.Type}</p>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT: MovieList - Displays grid of movie cards
// ============================================================================
function MovieList({ movies, loading, error }) {
  // Context API: Consume theme to style the list
  const { isDarkMode } = useContext(ThemeContext);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (movies.length === 0) return <div className="no-results">No movies found</div>;

  return (
    <div className={`movie-grid ${isDarkMode ? 'dark' : ''}`}>
      {movies.map(movie => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT: MovieApp - The complete demo application
// ============================================================================
function MovieApp() {
  // useState: Store the current search query
  const [searchQuery, setSearchQuery] = useState('alien');

  // Custom Hook: Use our custom hook for movie searching
  const { movies, loading, error } = useMovieSearch(searchQuery);

  // useEffect: Set initial search when component mounts (runs once)
  useEffect(() => {
    console.log("🎬 MovieApp mounted - default search: alien");
  }, []);

  return (
    // Context API: Wrap everything in ThemeProvider
    <ThemeProvider>
      <div className="movie-app">
        {/* Header with search and theme toggle */}
        <header className="movie-header">
          <h1>🎬 Movie Search Demo</h1>
          <div className="header-controls">
            {/* Custom Hook usage - triggers search (debounced) */}
            <SearchBar onSearch={setSearchQuery} />
            {/* Context API - theme toggle button */}
            <ThemeToggle />
          </div>
        </header>

        {/* Main content area */}
        <main>
          <p className="search-info">
            Searching for: <strong>{searchQuery}</strong>
          </p>
          
          {/* Custom Hook result + useState for conditional rendering */}
          <MovieList movies={movies} loading={loading} error={error} />
        </main>

        {/* Demo explanation footer */}
        <footer className="demo-footer">
          <h3>📚 Concepts Demonstrated:</h3>
          <ul>
            <li><strong>useState</strong> - Manages search query, movies, loading, error state</li>
            <li><strong>useEffect</strong> - Fetches data on mount and when query changes</li>
            <li><strong>Custom Hook (useMovieSearch)</strong> - Encapsulates all fetching logic</li>
            <li><strong>Context API (ThemeContext)</strong> - Shares theme state across components</li>
            <li><strong>Cleanup (AbortController)</strong> - Cancels pending requests</li>
          </ul>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default MovieApp;