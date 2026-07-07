import { useState, useDeferredValue, memo } from 'react';

// An expensive component that simulates rendering a large or slow list
const SlowList = memo(function SlowList({ text }) {
  console.log(`🔴 SlowList: Rendering for query "${text}"`);
  
  // Artificially slow down rendering
  const startTime = performance.now();
  while (performance.now() - startTime < 100) {
    // Do nothing for 100ms per render to simulate lag
  }

  // Create list items matching the input text
  const items = [];
  for (let i = 0; i < 30; i++) {
    items.push(<li key={i}>Match {i + 1} for "{text}"</li>);
  }

  return (
    <div style={{ marginTop: '20px', padding: '15px', border: '1px dashed var(--border)', borderRadius: '8px' }}>
      <h4>Slow Results List (100ms artificial delay)</h4>
      <ul style={{ paddingLeft: '20px', margin: '10px 0 0 0' }}>
        {items}
      </ul>
    </div>
  );
});

export default function DeferredValueDemo() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  // Determine if the results are lagging behind the active query input
  const isStale = query !== deferredQuery;

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useDeferredValue</code> Demo</h2>
        <p className="practice-description">
          Keep your inputs fast and responsive by deferring slow UI renders until the main typing actions finish.
        </p>

        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label htmlFor="deferred-input" className="form-label">Search Query (Type rapidly!)</label>
          <input
            type="text"
            id="deferred-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type some text..."
            className="form-input"
          />
        </div>

        {/* Visual cue when the UI is displaying stale, deferred data */}
        <div
          style={{
            opacity: isStale ? 0.6 : 1,
            transition: 'opacity 0.2s ease',
          }}
        >
          {isStale && (
            <p style={{ color: 'var(--accent)', fontSize: '13px', marginBottom: '10px' }}>
              ⏳ Loading matches for latest query... (showing matches for "{deferredQuery}")
            </p>
          )}
          <SlowList text={deferredQuery} />
        </div>
      </div>
    </div>
  );
}
