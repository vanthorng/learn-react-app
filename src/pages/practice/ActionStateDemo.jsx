import { useActionState } from 'react';

// A simulated API function that resolves after 1.5 seconds
async function updateUsername(prevState, formData) {
  const username = formData.get('username');
  
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  if (!username || username.trim() === '') {
    return {
      success: false,
      error: 'Username cannot be empty!',
      value: '',
    };
  }
  
  if (username.toLowerCase() === 'admin') {
    return {
      success: false,
      error: 'The name "admin" is reserved!',
      value: username,
    };
  }
  
  return {
    success: true,
    message: `Username successfully updated to "${username}"!`,
    value: username,
  };
}

export default function ActionStateDemo() {
  const [state, formAction, isPending] = useActionState(updateUsername, {
    success: false,
    error: null,
    message: '',
    value: '',
  });

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React 19: <code>useActionState</code> Demo</h2>
        <p className="practice-description">
          This demo shows how <code>useActionState</code> manages form submissions, validation errors,
          and loading states automatically without manual <code>useState</code> hooks.
        </p>

        <form action={formAction} className="practice-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">Update Username</label>
            <input
              type="text"
              id="username"
              name="username"
              defaultValue={state.value}
              disabled={isPending}
              placeholder="Enter a new username..."
              className="form-input"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className={`submit-button ${isPending ? 'pending' : ''}`}
          >
            {isPending ? 'Updating...' : 'Update Name'}
          </button>
        </form>

        {/* Display feedback messages */}
        {state.error && (
          <div className="message error-message">
            <strong>❌ Error:</strong> {state.error}
          </div>
        )}

        {state.success && (
          <div className="message success-message">
            <strong>✅ Success:</strong> {state.message}
          </div>
        )}
      </div>
    </div>
  );
}
