import { useState, useEffect, useDebugValue } from 'react';

// Custom hook that tracks window size
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 1. Basic usage: Pass a value to display directly in React DevTools
  // useDebugValue(`${size.width}x${size.height}`);

  // 2. Optimized usage: Pass a formatting function as the second argument.
  // This function only runs if React DevTools is open, avoiding overhead.
  useDebugValue(size, (s) => `Viewport size: Width ${s.width}px, Height ${s.height}px`);

  return size;
}

export default function DebugValueDemo() {
  const size = useWindowSize();

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useDebugValue</code> Demo</h2>
        <p className="practice-description">
          This hook is used <b>exclusively inside custom hooks</b> to display custom diagnostic labels
          in React Developer Tools. It has no visual effect on the page itself.
        </p>

        <div style={{ padding: '15px', background: 'var(--code-bg)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Active Viewport Metrics</h4>
          <p style={{ margin: '0 0 8px 0', fontSize: '15px' }}>
            Width: <strong style={{ color: 'var(--accent)' }}>{size.width}px</strong>
          </p>
          <p style={{ margin: 0, fontSize: '15px' }}>
            Height: <strong style={{ color: 'var(--accent)' }}>{size.height}px</strong>
          </p>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>How to test this:</b>
          <br />
          1. Open browser developer tools (F12) and go to the <b>Components</b> tab (React DevTools).
          <br />
          2. Select the <code>DebugValueDemo</code> component.
          <br />
          3. Look at the right panel under <b>hooks</b>. You will see <code>WindowSize: "Viewport size: Width ...px, Height ...px"</code>.
        </p>
      </div>
    </div>
  );
}
