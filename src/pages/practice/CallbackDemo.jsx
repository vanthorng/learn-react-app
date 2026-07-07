import { useState, useCallback, memo } from 'react';

// Child component wrapped in memo to prevent re-renders unless props change
const ExpensiveList = memo(function ExpensiveList({ items, onAdd }) {
  console.log('🔴 ExpensiveList: Rendered!');
  
  return (
    <div style={{ marginTop: '20px', padding: '15px', border: '1px dashed var(--border)', borderRadius: '8px' }}>
      <h3>Expensive Child Component</h3>
      <p style={{ fontSize: '14px', color: 'var(--text)' }}>
        This child component is optimized with <code>React.memo</code>. It will only re-render if its props (<code>items</code> or <code>onAdd</code>) change.
      </p>
      <button type="button" onClick={onAdd} className="submit-button">
        Add Custom Item
      </button>
      <ul style={{ marginTop: '12px', paddingLeft: '20px' }}>
        {items.map((item, idx) => (
          <li key={idx} style={{ color: 'var(--text-h)' }}>{item}</li>
        ))}
      </ul>
    </div>
  );
});

export default function CallbackDemo() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(['Apple', 'Banana']);
  const [useOptimization, setUseOptimization] = useState(true);

  // 1. NON-OPTIMIZED: Function is recreated on EVERY render
  const addWithoutCallback = () => {
    setItems((prev) => [...prev, `New Item (${prev.length + 1})`]);
  };

  // 2. OPTIMIZED: Function identity is cached across renders
  const addWithCallback = useCallback(() => {
    setItems((prev) => [...prev, `New Item (${prev.length + 1})`]);
  }, []); // Empty dependency array means the function is only created once

  return (
    <div className="practice-container" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useCallback</code> Demo</h2>
        <p className="practice-description">
          Open your browser's console tab to watch the logs when you click <b>Increment Count</b>.
        </p>

        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>Parent Count</span>
            <button
              type="button"
              className="counter"
              style={{ margin: 0 }}
              onClick={() => setCount((c) => c + 1)}
            >
              Count: {count}
            </button>
          </div>

          <div>
            <span style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>Toggle Optimization</span>
            <button
              type="button"
              className="submit-button"
              style={{
                background: useOptimization ? 'var(--accent)' : '#ef4444',
                color: '#fff',
                padding: '5px 12px',
                fontSize: '14px',
              }}
              onClick={() => setUseOptimization(!useOptimization)}
            >
              {useOptimization ? 'useCallback (ON)' : 'useCallback (OFF)'}
            </button>
          </div>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '16px' }}>
          {useOptimization ? (
            <span>
              ✅ <b>Optimized Mode:</b> Changing "Parent Count" <b>will not</b> re-render the child component because the callback's reference is cached.
            </span>
          ) : (
            <span>
              ❌ <b>Unoptimized Mode:</b> Changing "Parent Count" <b>will</b> trigger a re-render of the child component because the callback reference changes on every render.
            </span>
          )}
        </p>

        <ExpensiveList
          items={items}
          onAdd={useOptimization ? addWithCallback : addWithoutCallback}
        />
      </div>
    </div>
  );
}
