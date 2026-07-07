import { useState } from 'react';

export default function StateDemo() {
  const [count, setCount] = useState(0);

  // 1. Direct update: can run into race conditions if triggered rapidly or multiple times
  const addThreeDirectly = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    // Since React batches these state updates, and "count" is locked in the closure,
    // this will only increment the count by 1, not 3!
    console.log(`Direct updates scheduled. Current count in closure: ${count}`);
  };

  // 2. Functional update: guarantees we always update the latest active state
  const addThreeFunctionally = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    // This updates the count by 3 successfully because React feeds the output of the
    // previous setter call into the next one.
  };

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useState</code> Demo</h2>
        <p className="practice-description">
          Add reactive local state variables to functional components. Updates to these variables
          trigger React to re-render the UI with the fresh state.
        </p>

        {/* Counter display */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '48px', fontWeight: 'bold', fontFamily: 'var(--mono)', color: 'var(--accent)' }}>
            {count}
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text)' }}>Current Count State</p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" onClick={() => setCount(count + 1)} className="submit-button" style={{ flex: 1 }}>
              Add 1
            </button>
            <button type="button" onClick={() => setCount(0)} className="counter" style={{ flex: 1, margin: 0 }}>
              Reset
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" onClick={addThreeDirectly} className="submit-button" style={{ flex: 1, background: '#ef4444' }}>
              Add 3 (Direct: Buggy)
            </button>
            <button type="button" onClick={addThreeFunctionally} className="submit-button" style={{ flex: 1, background: '#10b981' }}>
              Add 3 (Functional: Correct)
            </button>
          </div>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>The Stale Closure Bug:</b> Click <b>Add 3 (Direct: Buggy)</b>. Notice it only increments count by <b>1</b>. Then click <b>Add 3 (Functional: Correct)</b> and notice it correctly adds <b>3</b>. Check the code logic in <code>StateDemo.jsx</code> to understand why.
        </p>
      </div>
    </div>
  );
}
