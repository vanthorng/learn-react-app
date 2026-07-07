import { useId } from 'react';

// A reusable form component that uses useId internally
function ReusableLoginForm({ formTitle }) {
  // Generate a unique base ID for this specific component instance
  const baseId = useId();

  return (
    <div style={{ padding: '15px', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '15px' }}>
      <h4 style={{ margin: '0 0 12px 0' }}>{formTitle}</h4>
      <p style={{ fontSize: '12px', color: 'var(--text)', margin: '0 0 10px 0' }}>
        Base ID generated for this instance: <code style={{ color: 'var(--accent)' }}>{baseId}</code>
      </p>

      <form className="practice-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          {/* Link label to input using the unique ID */}
          <label htmlFor={`${baseId}-email`} className="form-label">Email Address</label>
          <input
            type="email"
            id={`${baseId}-email`}
            placeholder="name@example.com"
            className="form-input"
            aria-describedby={`${baseId}-email-help`}
          />
          <span id={`${baseId}-email-help`} style={{ fontSize: '11px', color: 'var(--text)' }}>
            We'll never share your email with anyone else.
          </span>
        </div>

        <div className="form-group">
          <label htmlFor={`${baseId}-password`} className="form-label">Password</label>
          <input
            type="password"
            id={`${baseId}-password`}
            placeholder="••••••••"
            className="form-input"
          />
        </div>
      </form>
    </div>
  );
}

export default function IdDemo() {
  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useId</code> Demo</h2>
        <p className="practice-description">
          Generate unique, stable IDs for accessibility attributes. Below are two instances of the exact same 
          component. Observe how their inputs have unique IDs, preventing duplicate ID clashes.
        </p>

        <ReusableLoginForm formTitle="Form Instance A" />
        <ReusableLoginForm formTitle="Form Instance B" />

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>Inspect Elements:</b> Right-click on the inputs above and select <b>Inspect</b>. Notice that the <code>id</code> and <code>aria-describedby</code> attributes match up perfectly, even though the component is rendered twice on the same page.
        </p>
      </div>
    </div>
  );
}
