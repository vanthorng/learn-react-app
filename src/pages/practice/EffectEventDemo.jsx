import { useState, useEffect, useRef, useInsertionEffect, useCallback, experimental_useEffectEvent } from 'react';

// useEffectEvent fallback/polyfill for React versions where it is not yet exported
const useEffectEventFallback = (fn) => {
  const ref = useRef(fn);
  useInsertionEffect(() => {
    ref.current = fn;
  });
  return useCallback((...args) => {
    return ref.current(...args);
  }, []);
};

const useEffectEvent = experimental_useEffectEvent || useEffectEventFallback;

export default function EffectEventDemo() {
  const [url, setUrl] = useState('/home');
  const [theme, setTheme] = useState('light');
  const [logs, setLogs] = useState([]);

  // useEffectEvent captures the latest state (theme) but is NOT reactive.
  // This means if `theme` changes, this event function updates its closure,
  // but it does not cause the useEffect below to re-trigger.
  const onVisit = useEffectEvent((visitedUrl) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [
      ...prev,
      `[${timestamp}] Visited ${visitedUrl} (Theme: ${theme})`,
    ]);
  });

  useEffect(() => {
    console.log(`🟢 useEffect: Connecting to analytics for ${url}...`);
    
    // Call the Effect Event
    onVisit(url);

    return () => {
      console.log(`🔴 useEffect: Disconnecting from analytics for ${url}`);
    };
  }, [url]); // Only re-run when `url` changes! `theme` is omitted and does not trigger it.

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React 19: <code>useEffectEvent</code> Demo</h2>
        <p className="practice-description">
          Extract non-reactive logic from your effects. This allows you to read the latest state (like the current theme) inside an effect without re-triggering the effect when that state changes.
        </p>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '13px', display: 'block', marginBottom: '4px' }}>Change Page (Triggers Effect)</span>
            <select
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="form-input"
              style={{ width: '100%' }}
            >
              <option value="/home">Home Page</option>
              <option value="/about">About Page</option>
              <option value="/store">Store Page</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '13px', display: 'block', marginBottom: '4px' }}>Change Theme (No Re-run)</span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="form-input"
              style={{ width: '100%' }}
            >
              <option value="light">Light Theme</option>
              <option value="dark">Dark Theme</option>
              <option value="sunset">Sunset Theme</option>
            </select>
          </div>
        </div>

        <div style={{ padding: '15px', background: 'var(--code-bg)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Analytics Logs</h4>
          <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', fontFamily: 'var(--mono)', color: 'var(--text)' }}>
            {logs.map((log, idx) => (
              <li key={idx}>{log}</li>
            ))}
          </ul>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>Observe:</b> Changing the page will log a new event and reconnect the analytics effect. Changing the theme will **not** trigger a reconnection, but the next time you change the page, the new theme is read correctly.
        </p>
      </div>
    </div>
  );
}
