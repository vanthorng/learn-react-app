import { useSyncExternalStore } from 'react';

// 1. Create a simple Vanilla JS external store (completely outside of React)
const todoStore = {
  todos: ['Write code', 'Learn React 19'],
  listeners: new Set(),

  // Add todo and notify all listeners
  addTodo(text) {
    this.todos = [...this.todos, text];
    this.emitChange();
  },

  // Subscribe callback used by React to listen for changes
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },

  // Read snapshot of data
  getSnapshot() {
    return this.todos;
  },

  emitChange() {
    for (let listener of this.listeners) {
      listener();
    }
  }
};

// Component A reading from the external store
function TodoConsumerA() {
  // 2. Pass store subscription, and snapshot getter
  const todos = useSyncExternalStore(
    (callback) => todoStore.subscribe(callback),
    () => todoStore.getSnapshot()
  );

  return (
    <div style={{ padding: '10px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px', marginBottom: '10px' }}>
      <h5>Consumer Component A</h5>
      <p style={{ fontSize: '13px', margin: '0 0 5px 0' }}>Active count: {todos.length}</p>
      <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px' }}>
        {todos.map((t, idx) => <li key={idx}>{t}</li>)}
      </ul>
    </div>
  );
}

// Component B reading from the exact same store
function TodoConsumerB() {
  const todos = useSyncExternalStore(
    (callback) => todoStore.subscribe(callback),
    () => todoStore.getSnapshot()
  );

  return (
    <div style={{ padding: '10px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px' }}>
      <h5>Consumer Component B</h5>
      <p style={{ fontSize: '13px', margin: 0 }}>Showing last item: <b>{todos[todos.length - 1]}</b></p>
    </div>
  );
}

export default function SyncExternalStoreDemo() {
  const handleAddTodo = () => {
    todoStore.addTodo(`Random Todo #${Math.floor(Math.random() * 1000)}`);
  };

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useSyncExternalStore</code> Demo</h2>
        <p className="practice-description">
          Subscribe to an external data store (outside React state, like Zustand, Redux, or vanilla JS objects)
          safely without render inconsistency or tearing.
        </p>

        <button type="button" onClick={handleAddTodo} className="submit-button" style={{ marginBottom: '15px', width: '100%' }}>
          Add Todo to Vanilla JS Store
        </button>

        <TodoConsumerA />
        <TodoConsumerB />

        <p style={{ fontSize: '13px', color: 'var(--text)', marginTop: '16px', lineHeight: '1.5' }}>
          💡 <b>How it works:</b> The todo items are stored inside a plain JavaScript object completely detached from React. Both React consumers use <code>useSyncExternalStore</code> to stay synchronized with this object in real time.
        </p>
      </div>
    </div>
  );
}
