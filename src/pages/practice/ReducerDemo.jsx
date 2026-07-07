import { useReducer, useState } from 'react';

// 1. Define the initial state structure
const initialState = [];

// 2. Define the reducer function containing all state transition logic
function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );
    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload);
    case 'CLEAR_COMPLETED':
      return state.filter((task) => !task.completed);
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

export default function ReducerDemo() {
  // 3. Initialize useReducer by passing the reducer and the initial state
  const [tasks, dispatch] = useReducer(taskReducer, initialState);
  const [taskText, setTaskText] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    
    // Dispatch an action containing type and payload details
    dispatch({ type: 'ADD_TASK', payload: taskText });
    setTaskText('');
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="practice-container">
      <div className="practice-card">
        <h2 className="practice-title">React: <code>useReducer</code> Demo</h2>
        <p className="practice-description">
          Consolidate state update logic into a single reducer function. This is highly beneficial
          for components with complex state structures or multiple action workflows.
        </p>

        {/* Task Form */}
        <form onSubmit={handleAddTask} className="practice-form" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              placeholder="Enter a new task..."
              className="form-input"
              style={{ flex: 1 }}
            />
            <button type="submit" className="submit-button">
              Add
            </button>
          </div>
        </form>

        {/* Action Controls */}
        {tasks.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text)' }}>
              Completed: <b>{completedCount} / {tasks.length}</b>
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                className="submit-button"
                style={{ background: '#ef4444', fontSize: '12px', padding: '4px 10px' }}
                onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
              >
                Clear Completed
              </button>
            )}
          </div>
        )}

        {/* Task List */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '10px',
            background: 'var(--code-bg)',
            maxHeight: '180px',
            overflowY: 'auto',
          }}
        >
          {tasks.length === 0 ? (
            <p style={{ margin: 0, textAlign: 'center', fontSize: '13px', color: 'var(--text)' }}>
              No tasks added yet. Add one above!
            </p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {tasks.map((task) => (
                <li
                  key={task.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px',
                    borderRadius: '6px',
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', flex: 1 }}>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
                    />
                    <span
                      style={{
                        fontSize: '14px',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? 'var(--text)' : 'var(--text-h)',
                      }}
                    >
                      {task.text}
                    </span>
                  </label>
                  
                  <button
                    type="button"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ef4444',
                      cursor: 'pointer',
                      fontSize: '16px',
                      padding: '0 4px',
                    }}
                    onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
