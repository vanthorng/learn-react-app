import { useState, useTransition, memo } from 'react';

// A slow-rendering component representing posts
const SlowPostsTab = memo(function SlowPostsTab() {
  console.log('🔴 SlowPostsTab: Rendering slow content...');
  
  // Artificially slow down rendering
  const startTime = performance.now();
  while (performance.now() - startTime < 150) {
    // 150ms delay
  }

  const posts = [];
  for (let i = 0; i < 30; i++) {
    posts.push(<li key={i}>Post Item #{i + 1}</li>);
  }

  return (
    <ul style={{ margin: '15px 0 0 0', paddingLeft: '20px', fontSize: '14px' }}>
      {posts}
    </ul>
  );
});

export default function TransitionDemo() {
  const [tab, setTab] = useState('about');
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (newTab) => {
    // Wrap the state update in startTransition to prevent the UI thread from freezing
    startTransition(() => {
      setTab(newTab);
    });
  };

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useTransition</code> Demo</h2>
        <p className="practice-description">
          Mark heavy state updates as non-urgent transitions. This keeps the UI responsive and interactive 
          during complex re-renders.
        </p>

        {/* Tab Buttons */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <button
            type="button"
            className="submit-button"
            style={{
              flex: 1,
              background: tab === 'about' ? 'var(--accent)' : 'var(--border)',
              color: tab === 'about' ? '#fff' : 'var(--text-h)',
            }}
            onClick={() => handleTabChange('about')}
          >
            About Tab (Fast)
          </button>
          
          <button
            type="button"
            className="submit-button"
            style={{
              flex: 1,
              background: tab === 'posts' ? 'var(--accent)' : 'var(--border)',
              color: tab === 'posts' ? '#fff' : 'var(--text-h)',
              position: 'relative',
            }}
            onClick={() => handleTabChange('posts')}
          >
            Posts Tab (Slow)
          </button>
        </div>

        {/* Pending status message */}
        {isPending && (
          <p style={{ color: 'var(--accent)', fontSize: '13px', margin: '0 0 10px 0' }}>
            ⏳ Switching tabs in the background...
          </p>
        )}

        {/* Tab Content Window */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '15px',
            background: 'var(--code-bg)',
            minHeight: '100px',
            opacity: isPending ? 0.6 : 1,
            transition: 'opacity 0.2s ease',
          }}
        >
          {tab === 'about' && (
            <div>
              <h4>About Page</h4>
              <p style={{ fontSize: '14px', margin: 0 }}>This tab renders instantly with zero performance impact.</p>
            </div>
          )}
          
          {tab === 'posts' && <SlowPostsTab />}
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>The transition effect:</b> Click the <b>Posts Tab (Slow)</b> button. Notice that the button state updates immediately, and you can still click the <b>About Tab</b> button to cancel the loading if you change your mind, because the slow posts tab is rendered concurrently in the background.
        </p>
      </div>
    </div>
  );
}
