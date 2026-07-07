import { useState, useEffect } from 'react';

export default function EffectDemo() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      console.log('🟢 useEffect: Setting up interval timer!');
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      console.log('🟡 useEffect: Timer is inactive, no interval active.');
    }

    // CLEANUP FUNCTION: Very important!
    // This runs when:
    // 1. The component unmounts.
    // 2. Before the effect runs again (e.g. when `isActive` changes).
    return () => {
      if (interval) {
        console.log('🔴 useEffect cleanup: Clearing active interval!');
        clearInterval(interval);
      }
    };
  }, [isActive]); // Dependency array: Re-run this effect when `isActive` changes

  const resetTimer = () => {
    setIsActive(false);
    setSeconds(0);
  };

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useEffect</code> Demo</h2>
        <p className="practice-description">
          Synchronize React state with external systems (like intervals, document titles, or APIs)
          and ensure resources are cleaned up properly.
        </p>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '48px', fontWeight: 'bold', fontFamily: 'var(--mono)', color: 'var(--accent)' }}>
            {seconds}s
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text)' }}>
            Status: <b>{isActive ? 'Running' : 'Paused'}</b>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="submit-button"
            style={{ flex: 1, background: isActive ? '#ef4444' : 'var(--accent)' }}
            onClick={() => setIsActive(!isActive)}
          >
            {isActive ? 'Pause' : 'Start'}
          </button>
          
          <button
            type="button"
            className="counter"
            style={{ flex: 1, margin: 0 }}
            onClick={resetTimer}
          >
            Reset
          </button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          Console check: Click <b>Start</b> and <b>Pause</b>, and observe the logs. Note how the previous timer interval is destroyed in the cleanup function before a new one is started.
        </p>
      </div>
    </div>
  );
}
