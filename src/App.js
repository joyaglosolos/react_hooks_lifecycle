import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import MovieApp from './MovieApp';

function App() {
  const [showMovieApp, setShowMovieApp] = useState(false);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Modern Frontend Foundations (ReactJS)<br/>Session 3: LIFECYCLE AND HOOKS</h1>
        <nav className="nav-links">
          <button onClick={() => setShowMovieApp(false)}>📚 Hook Concepts</button>
          <button onClick={() => setShowMovieApp(true)}>🎬 API Demo</button>
        </nav>
      </header>
      <main className="App-main">
        {showMovieApp ? (
          <MovieApp />
        ) : (
          <div className="concepts-view">
            <CollapsibleSection
              title="Rules of Hooks"
              result={<RulesDemo />}
              code={null}
              isRulesSection={true}
            />

            <CollapsibleSection
              title="Basic Format: Runs after every render"
              result={<RenderDemo />}
              code={`useEffect(() => {
  console.log("Component rendered");
});`}
            />

            <CollapsibleSection
              title="On Mount (Runs only once)"
              result={<MountDemo />}
              code={`useEffect(() => {
  console.log("Component mounted!");
}, []);

// 👉 Empty dependency array = runs only once`}
            />

            <CollapsibleSection
              title="On Update (Runs when a value changes)"
              result={<DependencyDemo />}
              code={`useEffect(() => {
  console.log("Count changed:", count);

  const interval = setInterval(() => {
    setCount(c => c + 1);
  }, 2000);

  return () => clearInterval(interval);
}, [count]);`}
            />

            <CollapsibleSection
              title="On UNMOUNT (Cleanup)"
              result={<CleanupDemo />}
              code={`useEffect(() => {
  const timer = setInterval(() => {
    console.log("Tick");
  }, 2000);

  // 👉 Cleanup function runs on unmount
  return () => {
    clearInterval(timer);
    console.log("USE EFFECT Unmounted!");
  };
}, []);`}
            />

            <CollapsibleSection
              title="Custom Hook: Reusable Logic"
              result={<CustomHookDemo />}
              code={`// Custom hook definition
function useInterval(callback, intervalSeconds) {
  useEffect(() => {
    const interval = intervalSeconds || 1;
    const id = setInterval(callback, interval * 1000);
    return () => clearInterval(id);
  }, [callback, intervalSeconds]);
}

// 👉 Using the custom hook
function MyComponent() {
  const [seconds, setSeconds] = useState(0);
  useInterval(() => setSeconds(s => s + 1), 1);
  return <p>Current Number: {seconds}</p>;
}`}
            />

            <CollapsibleSection
              title="Context API: Shared State"
              result={<ContextDemo />}
              code={`// Step 1: Create Context
const UserContext = React.createContext();

// Step 2: Provide Context
function UserProvider({ children }) {
  const [user, setUser] = useState({ name: "Joy", role: "Admin" });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

// Step 3: Consume Context
function UserProfile() {
  const { user } = React.useContext(UserContext);
  return <p>UserProfile: Hello {user.name}! Role: {user.name}</p>;
}
  
function UserSettings() {
  const { user } = React.useContext(UserContext);
  return <p>UserSettings: Managing {user.name}! </p>;
}`}
            />

            <CollapsibleSection
              title="Common Mistakes & Best Practices"
              result={<BestPracticesDemo />}
              code={null}
              isBestPracticesSection={true}
            />
          </div>
        )}
      </main>
    </div>
  );
}

// ============================================================================
// COLLAPSIBLE SECTION COMPONENT
// ============================================================================
function CollapsibleSection({ title, result, code, isRulesSection, isBestPracticesSection }) {
  const [isOpen, setIsOpen] = useState(false);

  if (isRulesSection) {
    return (
      <section className="example-section">
        <button className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
          <span className="collapsible-title">{title}</span>
          <span className="collapsible-icon">{isOpen ? '▼' : '▶'}</span>
        </button>
        {isOpen && (
          <div className="collapsible-content">
            <RulesDemo />
          </div>
        )}
      </section>
    );
  }

  if (isBestPracticesSection) {
    return (
      <section className="example-section">
        <button className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
          <span className="collapsible-title">{title}</span>
          <span className="collapsible-icon">{isOpen ? '▼' : '▶'}</span>
        </button>
        {isOpen && (
          <div className="collapsible-content">
            <BestPracticesDemo />
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="example-section">
      <button className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
        <span className="collapsible-title">{title}</span>
        <span className="collapsible-icon">{isOpen ? '▼' : '▶'}</span>
      </button>
      {isOpen && (
        <div className="collapsible-content">
          <div className="comparison-container">
            <div className="result-panel">
              <h3>Result</h3>
              <div className="result-content">{result}</div>
            </div>
            <div className="code-panel">
              <h3>Code</h3>
              <pre className="code-block">
                <code>{code}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================================
// EXAMPLE COMPONENTS
// ============================================================================

// Best Practices & Common Mistakes Demo
function BestPracticesDemo() {
  return (
    <div className="rules-demo">
      {/* Common Mistakes */}
      <div className="rule-section">
        <h3>⚠️ Common Mistakes</h3>
        
        <div className="mistake-item">
          <h4>Missing dependency array</h4>
          <div className="comparison-container">
            <div className="code-panel wrong">
              <h3>❌ Wrong</h3>
              <pre className="code-block">{`useEffect(() => {
  console.log("Runs on every render!");
});`}</pre>
            </div>
            <div className="code-panel correct">
              <h3>✅ Correct</h3>
              <pre className="code-block">{`// Run once on mount
useEffect(() => {
  console.log("Runs once!");
}, []);

// Run when count changes
useEffect(() => {
  console.log("Count:", count);
}, [count]);`}</pre>
            </div>
          </div>
        </div>

        <div className="mistake-item">
          <h4>Infinite re-renders</h4>
          <div className="comparison-container">
            <div className="code-panel wrong">
              <h3>❌ Wrong</h3>
              <pre className="code-block">{`useEffect(() => {
  setCount(count + 1); // Updates state, triggers render, infinite loop!
}, [count]);`}</pre>
            </div>
            <div className="code-panel correct">
              <h3>✅ Correct</h3>
              <pre className="code-block">{`useEffect(() => {
  // Use functional update to avoid dependency
  setCount(c => c + 1);
}, []); // Empty = runs once`}</pre>
            </div>
          </div>
        </div>

        <div className="mistake-item">
          <h4>Updating state inside render</h4>
          <div className="comparison-container">
            <div className="code-panel wrong">
              <h3>❌ Wrong</h3>
              <pre className="code-block">{`function MyComponent() {
  const [count, setCount] = useState(0);
  
  // ❌ Don't call setState during render
  if (count === 0) {
    setCount(1);
  }
}`}</pre>
            </div>
            <div className="code-panel correct">
              <h3>✅ Correct</h3>
              <pre className="code-block">{`function MyComponent() {
  const [count, setCount] = useState(0);
  
  // ✅ Use useEffect for side effects
  useEffect(() => {
    if (count === 0) {
      setCount(1);
    }
  }, [count]);
}`}</pre>
            </div>
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className="rule-section">
        <h3>✅ Best Practices</h3>
        
        <div className="mistake-item">
          <h4>Keep components pure</h4>
          <pre className="code-block best-practice">{`// ✅ Pure: same input = same output
function UserCard({ name, email }) {
  return <div>{name} - {email}</div>;
}

// ❌ Impure: random values change on each render
function BadComponent() {
  const random = Math.random(); // Don't do this!
  return <div>{random}</div>;
}`}</pre>
        </div>

        <div className="mistake-item">
          <h4>Name custom hooks with "use"</h4>
          <pre className="code-block best-practice">{`// ✅ Correct naming
function useUserData(userId) { ... }
function useAuth() { ... }

// ❌ Wrong - won't work!
function getUserData(userId) { ... }`}</pre>
        </div>

        <div className="mistake-item">
          <h4>Prefer derived values over extra state</h4>
          <div className="comparison-container">
            <div className="code-panel wrong">
              <h3>❌ Extra state</h3>
              <pre className="code-block">{`const [firstName, setFirstName] = useState("John");
const [lastName, setLastName] = useState("Doe");
const [fullName, setFullName] = useState("John Doe");

useEffect(() => {
  setFullName(firstName + " " + lastName);
}, [firstName, lastName]);`}</pre>
            </div>
            <div className="code-panel correct">
              <h3>✅ Derived</h3>
              <pre className="code-block">{`const [firstName, setFirstName] = useState("John");
const [lastName, setLastName] = useState("Doe");

// ✅ No state needed - derive it!
const fullName = firstName + " " + lastName;`}</pre>
            </div>
          </div>
        </div>

        <div className="mistake-item">
          <h4>Cleanup effects when needed</h4>
          <pre className="code-block best-practice">{`useEffect(() => {
  const subscription = subscribe(id);
  
  // ✅ Always clean up!
  return () => {
    subscription.unsubscribe();
  };
}, [id]);`}</pre>
        </div>
      </div>
    </div>
  );
}

// Rules of Hooks Demo
function RulesDemo() {
  return (
    <div className="rules-demo">
      {/* Rule 1 */}
      <div className="rule-section">
        <h3>Rule 1: Only Call Hooks at the Top Level</h3>
        <p className="rule-description">
          Don't call hooks inside loops, conditions, or nested functions.
          Always use hooks at the top level of your React function.
        </p>
        <div className="comparison-container">
          <div className="code-panel wrong">
            <h3>❌ Wrong</h3>
            <pre className="code-block">{`function MyComponent() {
  const [count, setCount] = useState(0);
  
  if (count > 0) {
    // ❌ DON'T call hooks inside conditions
    useEffect(() => {
      console.log("Count changed");
    }, [count]);
  }
  
  return <div>{count}</div>;
}`}</pre>
          </div>
          <div className="code-panel correct">
            <h3>✅ Correct</h3>
            <pre className="code-block">{`function MyComponent() {
  const [count, setCount] = useState(0);
  
  // ✅ Always call hooks at top level
  useEffect(() => {
    console.log("Count changed");
  }, [count]);
  
  return <div>{count}</div>;
}`}</pre>
          </div>
        </div>
      </div>

      {/* Rule 2 */}
      <div className="rule-section">
        <h3>Rule 2: Only Call Hooks from React Functions</h3>
        <p className="rule-description">
          Don't call hooks from regular JavaScript functions or class components.
          Only call them from function components or custom hooks.
        </p>
        <div className="comparison-container">
          <div className="code-panel wrong">
            <h3>❌ Wrong</h3>
            <pre className="code-block">{`// ❌ DON'T call hooks in regular function
function regularFunction() {
  const [data, setData] = useState(null);
  return data;
}

// ❌ DON'T call hooks in class component
class MyClass extends React.Component {
  render() {
    const [count, setCount] = useState(0);
    return <div>{count}</div>;
  }
}`}</pre>
          </div>
          <div className="code-panel correct">
            <h3>✅ Correct</h3>
            <pre className="code-block">{`// ✅ Call hooks in function components
function MyComponent() {
  const [count, setCount] = useState(0);
  return <div>{count}</div>;
}

// ✅ Call hooks in custom hooks
function useCustomHook() {
  const [data, setData] = useState(null);
  return data;
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

// Basic Format: Runs after every render
function RenderDemo() {
  const [logs, setLogs] = useState([]);
  const renderCount = useRef(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    renderCount.current += 1;
    setLogs(prev => [...prev, `Render at ${new Date().toLocaleTimeString()}`]);
  });

  return (
    <div className="demo-box">
      <p>Render count: <strong>{renderCount.current}</strong></p>
      <div className="log-output">
        {logs.map((log, i) => (
          <div key={i} className="log-line">{log}</div>
        ))}
      </div>
    </div>
  );
}

// On Mount: Runs only once
function MountDemo() {
  const [logs, setLogs] = useState([]);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      setLogs(["✅ Component mounted!"]);
    }
  }, []);

  return (
    <div className="demo-box">
      <div className="log-output">
        {logs.map((log, i) => (
          <div key={i} className="log-line">{log}</div>
        ))}
      </div>
    </div>
  );
}

// On Update: Runs when dependencies change
function DependencyDemo() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    setLogs(prev => [...prev, `✅ Count changed to ${count}`]);
  }, [count]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => c + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="demo-box">
      <p>Current count: <strong>{count}</strong></p>
      <div className="log-output">
        {logs.slice(-3).map((log, i) => (
          <div key={i} className="log-line">{log}</div>
        ))}
      </div>
    </div>
  );
}

// Custom Hook: useInterval
function useInterval(callback, intervalSeconds) {
  useEffect(() => {
    const interval = intervalSeconds || 1;
    const id = setInterval(callback, interval * 1000);
    return () => clearInterval(id);
  }, [callback, intervalSeconds]);
}

// Custom Hook Demo
function CustomHookDemo() {
  const [seconds, setSeconds] = useState(0);
  const [intervalInput, setIntervalInput] = useState('');
  const intervalValue = intervalInput === '' ? 1 : Number(intervalInput);

  useInterval(() => {
    setSeconds(s => s + 1);
  }, intervalValue);

  return (
    <div className="demo-box">
      <p>Current Number: <strong>{seconds}</strong></p>
      <p>Interval: <strong>{intervalValue}s</strong></p>
      <div className="input-group">
        <label>Enter interval (seconds): </label>
        <input
          type="number"
          value={intervalInput}
          onChange={(e) => setIntervalInput(e.target.value)}
          placeholder="default: 1"
          min="1"
        />
      </div>
    </div>
  );
}

// Context API Demo
const UserContext = React.createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState({ name: "Joy", role: "Admin" });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

function UserProfile() {
  const { user } = React.useContext(UserContext);
  return (
    <div className="context-box">
      <p><b>UserProfile:</b> Hello {user.name}! Role: {user.role}</p>
    </div>
  );
}

function UserSettings() {
  const { user } = React.useContext(UserContext);
  return (
    <div className="context-box">
      <p><b>UserSettings:</b> Managing {user.name}</p>
    </div>
  );
}

function UserSettingsButton() {
  const { setUser } = React.useContext(UserContext);
  return (
    <button onClick={() => setUser({ name: "Alex", role: "User" })}>
      Switch User
    </button>
  );
}

function ContextDemo() {
  return (
    <div className="demo-box">
      <UserProvider>
        <UserProfile />
        <UserSettings />
        <div className="context-box" style={{ marginTop: '10px', textAlign: 'center' }}>
          <UserSettingsButton />
        </div>
      </UserProvider>
    </div>
  );
}

// On Unmount: Cleanup
function CleanupDemo() {
  const [show, setShow] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [logs, setLogs] = useState([]);
  const lastLoggedRef = useRef(0);

  useEffect(() => {
    if (!show) {
      setLogs(prev => [...prev, 'USE EFFECT Unmounted!']);
      lastLoggedRef.current = 0;
      return;
    }

    setSeconds(0);
    setLogs(['Timer started']);
    lastLoggedRef.current = 0;

    const timer = setInterval(() => {
      setSeconds(s => {
        const newVal = s + 1;
        if (newVal !== lastLoggedRef.current) {
          lastLoggedRef.current = newVal;
          setLogs(l => [...l, `Tick: ${newVal}`]);
        }
        return newVal;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [show]);

  return (
    <div className="demo-box">
      {show && <p>Timer: <strong>{seconds}s</strong></p>}
      <div className="log-output">
        {logs.map((log, i) => (
          <div key={i} className="log-line">{log}</div>
        ))}
      </div>
      <button onClick={() => setShow(!show)}>
        {show ? 'Unmount (see cleanup)' : 'Mount again'}
      </button>
    </div>
  );
}

export default App;