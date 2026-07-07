import { createContext, useContext, useState } from 'react';

// 1. Create a Context with a default value
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

// A deeply nested child component that consumes the context
function ThemeDisplayCard() {
  // 3. Consume the context using the useContext hook
  const { theme, toggleTheme } = useContext(ThemeContext);

  const themeStyles = {
    light: {
      background: '#ffffff',
      color: '#08060d',
      border: '1px solid #e5e4e7',
    },
    dark: {
      background: '#1f2028',
      color: '#f3f4f6',
      border: '1px solid #2e303a',
    },
    neon: {
      background: '#0d0d1a',
      color: '#39ff14',
      border: '2px solid #39ff14',
      boxShadow: '0 0 10px #39ff14',
    },
  };

  const currentStyle = themeStyles[theme] || themeStyles.light;

  return (
    <div
      style={{
        padding: '20px',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
        ...currentStyle,
      }}
    >
      <h4>Deeply Nested Child Component</h4>
      <p style={{ fontSize: '14px', marginBottom: '16px' }}>
        This card is consuming the current theme: <b>{theme.toUpperCase()}</b> directly from context.
        It does not receive the theme via props!
      </p>
      
      <button
        type="button"
        onClick={toggleTheme}
        className="submit-button"
        style={{
          background: theme === 'neon' ? '#39ff14' : 'var(--accent)',
          color: theme === 'neon' ? '#0d0d1a' : '#fff',
          fontWeight: 'bold',
        }}
      >
        Toggle theme from here
      </button>
    </div>
  );
}

// Intermediate component that does NOT use or pass down theme props
function MiddleComponent() {
  return (
    <div style={{ padding: '15px 0', borderLeft: '3px solid var(--accent)', paddingLeft: '15px', margin: '15px 0' }}>
      <p style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '10px' }}>
        👉 <b>Middle Component:</b> I don't receive any theme props, and I don't pass them down. I am just a structural component.
      </p>
      <ThemeDisplayCard />
    </div>
  );
}

export default function ContextDemo() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'neon';
      return 'light';
    });
  };

  return (
    // 2. Wrap components in the Provider and pass the current state as value
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="practice-container">
        <div className="practice-card">
          <h2 className="practice-title">React: <code>useContext</code> Demo</h2>
          <p className="practice-description">
            Avoid "Prop Drilling" by sharing values like themes, user sessions, or configurations across
            the entire component tree.
          </p>

          <div style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '14px', marginRight: '10px' }}>Current Active Theme:</span>
            <strong style={{ color: 'var(--accent)' }}>{theme.toUpperCase()}</strong>
          </div>

          <MiddleComponent />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
