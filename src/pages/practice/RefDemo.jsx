import { useRef, useState } from 'react';

export default function RefDemo() {
  const [renderCount, setRenderCount] = useState(0);
  
  // 1. A ref holding a mutable count value
  const clickRef = useRef(0);
  
  // 2. A ref holding a reference to the DOM element
  const inputRef = useRef(null);

  const handleRefClick = () => {
    // Mutate the ref value directly. This does NOT trigger a re-render.
    clickRef.current += 1;
    console.log(`Ref count incremented to: ${clickRef.current} (No re-render triggered)`);
  };

  const forceRender = () => {
    setRenderCount((prev) => prev + 1);
  };

  const focusInput = () => {
    // Access the raw DOM node directly and focus it
    inputRef.current.focus();
  };

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useRef</code> Demo</h2>
        <p className="practice-description">
          Store mutable values that do not trigger re-renders when updated, or reference real HTML elements
          in the DOM directly.
        </p>

        {/* DOM Reference Section */}
        <div style={{ marginBottom: '25px', paddingBottom: '20px', borderBottom: '1px solid var(--border)' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>1. DOM Node Reference</h4>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Click focus button to select me..."
              className="form-input"
              style={{ flex: 1 }}
            />
            <button type="button" onClick={focusInput} className="submit-button">
              Focus Input
            </button>
          </div>
        </div>

        {/* State vs Ref Counter Section */}
        <div>
          <h4 style={{ margin: '0 0 10px 0' }}>2. Ref Value vs. State Render</h4>
          <p style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '12px' }}>
            Clicking the Ref count increases the value in memory but <b>does not re-render</b> the screen.
            Click Force Render to synchronize the visual display with the ref.
          </p>

          <div style={{ padding: '12px', background: 'var(--code-bg)', borderRadius: '8px', marginBottom: '15px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '14px' }}>
              Ref value (in memory): <strong>{clickRef.current}</strong>
            </p>
            <p style={{ margin: 0, fontSize: '14px' }}>
              Total Component Renders: <strong>{renderCount}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" onClick={handleRefClick} className="submit-button" style={{ flex: 1 }}>
              Increment Ref
            </button>
            <button type="button" onClick={forceRender} className="counter" style={{ flex: 1, margin: 0 }}>
              Force Render
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
