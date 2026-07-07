import { useState, useMemo } from 'react';

// A simulated slow calculation (e.g., filtering a huge database or doing heavy math)
function performHeavyMath(number) {
  console.log(`🔴 performHeavyMath: Running calculations for number: ${number}`);
  const startTime = performance.now();
  while (performance.now() - startTime < 150) {
    // Artificial 150ms delay
  }
  return number * 23 * 45;
}

export default function MemoDemo() {
  const [number, setNumber] = useState(1);
  const [count, setCount] = useState(0);
  const [useOptimization, setUseOptimization] = useState(true);

  // 1. Without useMemo: runs on EVERY render (e.g. when count changes!)
  const mathResultWithoutMemo = performHeavyMath(number);

  // 2. With useMemo: runs ONLY when the `number` dependency changes
  const mathResultWithMemo = useMemo(() => {
    return performHeavyMath(number);
  }, [number]);

  const activeResult = useOptimization ? mathResultWithMemo : mathResultWithoutMemo;

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useMemo</code> Demo</h2>
        <p className="practice-description">
          Cache the results of expensive calculations to prevent them from re-running on every render
          caused by unrelated state updates.
        </p>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '13px', display: 'block', marginBottom: '4px' }}>Input Number (Heavy Calculation)</span>
            <input
              type="number"
              value={number}
              onChange={(e) => setNumber(Number(e.target.value))}
              className="form-input"
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '13px', display: 'block', marginBottom: '4px' }}>Unrelated State (Count)</span>
            <button
              type="button"
              className="counter"
              style={{ margin: 0, width: '100%', height: '44px' }}
              onClick={() => setCount((c) => c + 1)}
            >
              Increment Count ({count})
            </button>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <span style={{ fontSize: '13px', display: 'block', marginBottom: '4px' }}>Toggle Optimization:</span>
          <button
            type="button"
            className="submit-button"
            style={{
              background: useOptimization ? 'var(--accent)' : '#ef4444',
              color: '#fff',
            }}
            onClick={() => setUseOptimization(!useOptimization)}
          >
            {useOptimization ? 'useMemo (ON - Fast renders)' : 'useMemo (OFF - Slow renders)'}
          </button>
        </div>

        <div style={{ padding: '15px', background: 'var(--code-bg)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>Calculation Results</h4>
          <p style={{ margin: 0 }}>
            Result: <strong style={{ color: 'var(--accent)' }}>{activeResult}</strong>
          </p>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>How to test:</b>
          <br />
          1. Turn <b>useMemo (OFF)</b>. Click <b>Increment Count</b>. Note the 150ms rendering delay on every click!
          <br />
          2. Turn <b>useMemo (ON)</b>. Click <b>Increment Count</b>. It responds instantly because the computation is cached!
        </p>
      </div>
    </div>
  );
}
