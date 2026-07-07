import { useRef, useImperativeHandle, useState } from 'react';

// A child component that exposes a custom API via the ref prop
// Note: In React 19, forwardRef is obsolete; refs can be received as ordinary props!
function CustomInput({ ref }) {
  const inputRef = useRef(null);
  const [shaking, setShaking] = useState(false);

  // Customize the handle exposed to parent components
  useImperativeHandle(ref, () => {
    return {
      // Expose a clean focus function
      focus() {
        inputRef.current.focus();
      },
      // Expose a custom function to trigger a shake effect
      shake() {
        setShaking(true);
        setTimeout(() => setShaking(false), 500);
      }
    };
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Type something..."
      className={`form-input ${shaking ? 'shake-animation' : ''}`}
      style={{
        width: '100%',
        transition: 'transform 0.1s ease',
      }}
    />
  );
}

export default function ImperativeHandleDemo() {
  const customInputRef = useRef(null);

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useImperativeHandle</code> Demo</h2>
        <p className="practice-description">
          Expose a custom set of methods (like focusing or animating) to a parent component 
          instead of giving it access to the raw underlying DOM node.
        </p>

        <div style={{ marginBottom: '20px' }}>
          <CustomInput ref={customInputRef} />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="submit-button"
            style={{ flex: 1 }}
            onClick={() => customInputRef.current.focus()}
          >
            Trigger Focus
          </button>
          
          <button
            type="button"
            className="counter"
            style={{ flex: 1, margin: 0 }}
            onClick={() => customInputRef.current.shake()}
          >
            Trigger Shake
          </button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>How it works:</b> The parent doesn't have access to the raw HTML input element. Instead, it interacts with a custom interface exposing <code>focus()</code> and <code>shake()</code>.
        </p>
      </div>
    </div>
  );
}
