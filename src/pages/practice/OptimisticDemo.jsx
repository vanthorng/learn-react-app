import { useOptimistic, useState, useRef } from 'react';

// Simulated database saving function
async function sendMessageAPI(text) {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // 1.5s network delay
  
  if (text.toLowerCase() === 'error') {
    throw new Error('Failed to deliver message!');
  }
  
  return {
    id: Math.random().toString(),
    text,
    sending: false,
  };
}

export default function OptimisticDemo() {
  const formRef = useRef(null);
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello there!', sending: false },
    { id: '2', text: 'Welcome to React 19!', sending: false },
  ]);

  // useOptimistic takes:
  // 1. The baseline state (what represents saved/actual state)
  // 2. An updater function: (state, newOptimisticValue) => nextState
  const [optimisticMessages, setOptimisticMessages] = useOptimistic(
    messages,
    (state, newMessageText) => [
      ...state,
      {
        id: Math.random().toString(),
        text: newMessageText,
        sending: true, // Marked as optimistic/sending
      },
    ]
  );

  async function formAction(formData) {
    const text = formData.get('message');
    if (!text || text.trim() === '') return;

    // Reset the input field immediately
    formRef.current.reset();

    // 1. Trigger the optimistic update (adds the message instantly with sending: true)
    setOptimisticMessages(text);

    try {
      // 2. Perform the actual async API request
      const savedMessage = await sendMessageAPI(text);
      
      // 3. Update the permanent state once successful
      setMessages((prev) => [...prev, savedMessage]);
    } catch (err) {
      alert(`⚠️ Error: ${err.message}`);
      // If error occurs, React automatically discards the optimistic updates
      // and rolls back to the current 'messages' baseline state!
    }
  }

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React 19: <code>useOptimistic</code> Demo</h2>
        <p className="practice-description">
          Render state updates instantly before an async request finishes. If the request fails,
          the state automatically rolls back to the baseline.
        </p>

        {/* Message Box */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '15px',
            height: '180px',
            overflowY: 'auto',
            background: 'var(--code-bg)',
            marginBottom: '15px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {optimisticMessages.map((msg) => (
            <div
              key={msg.id}
              style={{
                alignSelf: 'flex-start',
                background: msg.sending ? 'rgba(170, 59, 255, 0.15)' : 'var(--bg)',
                border: '1px solid var(--border)',
                padding: '8px 12px',
                borderRadius: '8px',
                fontSize: '14px',
                color: 'var(--text-h)',
                opacity: msg.sending ? 0.6 : 1,
                fontStyle: msg.sending ? 'italic' : 'normal',
                transition: 'opacity 0.2s ease',
              }}
            >
              {msg.text} {msg.sending && <small style={{ color: 'var(--accent)' }}>(Sending...)</small>}
            </div>
          ))}
        </div>

        {/* Form */}
        <form ref={formRef} action={formAction} className="practice-form">
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              name="message"
              placeholder="Type a message (or 'error' to fail)..."
              className="form-input"
              style={{ flex: 1 }}
            />
            <button type="submit" className="submit-button">
              Send
            </button>
          </div>
        </form>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>How to test:</b>
          <br />
          1. Type "Hello!" and hit Send. Note how the message appears in the list <b>instantly</b> (gray/italicized) while the simulated 1.5s server API is resolving.
          <br />
          2. Type "error" and hit Send. Observe how it updates instantly but then **rolls back** and disappears once the API rejects the request.
        </p>
      </div>
    </div>
  );
}
