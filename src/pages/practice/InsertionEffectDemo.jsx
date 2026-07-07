import { useState, useInsertionEffect } from 'react';

// A simple simulated CSS-in-JS injection hook
function useDynamicThemeRule(color) {
  useInsertionEffect(() => {
    console.log(`🟢 useInsertionEffect: Injecting style rules for color: ${color}`);
    
    // Create and inject a style tag
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      .dynamic-accent-card {
        border-color: ${color} !important;
        box-shadow: 0 0 15px ${color}33 !important;
      }
      .dynamic-accent-text {
        color: ${color} !important;
      }
    `;
    document.head.appendChild(styleTag);

    // Cleanup style tag when color changes or unmounts
    return () => {
      console.log(`🔴 useInsertionEffect Cleanup: Removing style rules for color: ${color}`);
      document.head.removeChild(styleTag);
    };
  }, [color]); // Re-runs and inserts stylesheet before any layout calculation
}

export default function InsertionEffectDemo() {
  const [color, setColor] = useState('#aa3bff');
  
  // Apply our dynamic dynamic theme rule
  useDynamicThemeRule(color);

  return (
    <div className="practice-container">
      <div className="practice-card dynamic-accent-card" style={{ transition: 'all 0.3s ease' }}>
        <h2 className="practice-title">React: <code>useInsertionEffect</code> Demo</h2>
        <p className="practice-description">
          A specialized hook intended <b>exclusively for CSS-in-JS libraries</b>. It allows inserting styles
          into the DOM head element before layout effects are calculated, preventing layout reflows.
        </p>

        <div style={{ marginBottom: '20px' }}>
          <span style={{ fontSize: '13px', display: 'block', marginBottom: '8px' }}>Select Accent Color:</span>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['#aa3bff', '#ef4444', '#10b981', '#f59e0b', '#3b82f6'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: c,
                  border: color === c ? '3px solid var(--text-h)' : '1px solid transparent',
                  cursor: 'pointer',
                  padding: 0,
                  boxSizing: 'border-box',
                }}
              />
            ))}
          </div>
        </div>

        <p style={{ fontSize: '14px' }}>
          This card's border and shadows are styled dynamically by injecting style tags. Currently using:{' '}
          <strong className="dynamic-accent-text">{color}</strong>.
        </p>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>Console check:</b> Select different colors and check your console. Notice how style tags are dynamically inserted and removed. In production, this happens synchronously before any element's layout is calculated.
        </p>
      </div>
    </div>
  );
}
