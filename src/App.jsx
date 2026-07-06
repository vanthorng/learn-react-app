import { useState } from 'react'
import './App.css'

const formTopics = [
  'Create an input field',
  'Store input value in state',
  'Handle form submit',
  'Clear input after submit',
  'Build a todo form',
  'Add items to a todo list',
  'Delete todo items',
]

const initialTodos = [
  {
    id: 1,
    text: 'Create a controlled input field',
  },
  {
    id: 2,
    text: 'Submit the form without refreshing the page',
  },
  {
    id: 3,
    text: 'Delete a todo from the list',
  },
]

function PageHeader() {
  return (
    <section className="hero-card">
      <p className="eyebrow">Branch 05</p>
      <h1>Forms</h1>
      <p className="intro">
        In this branch, you will practice controlled inputs, form submit events,
        clearing form fields, and updating a todo list with React state.
      </p>
    </section>
  )
}

function TopicList() {
  return (
    <section className="card">
      <div className="section-heading">
        <p className="eyebrow">Form Checklist</p>
        <h2>What You Are Practicing</h2>
        <p>
          These topics match the form skills in this branch. The todo app below
          uses each idea in a small, beginner-friendly example.
        </p>
      </div>

      <ul className="topic-list">
        {formTopics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </section>
  )
}

function TodoForm({ onAddTodo }) {
  const [todoText, setTodoText] = useState('')
  const trimmedTodoText = todoText.trim()

  function handleSubmit(event) {
    event.preventDefault()

    if (!trimmedTodoText) {
      return
    }

    onAddTodo(trimmedTodoText)
    setTodoText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-input">New todo</label>
      <div className="form-row">
        <input
          id="todo-input"
          type="text"
          value={todoText}
          onChange={(event) => setTodoText(event.target.value)}
          placeholder="Example: Practice React forms"
        />
        <button type="submit" disabled={!trimmedTodoText}>
          Add todo
        </button>
      </div>
      <p className="form-help">
        The input value is stored in state. After submit, React clears it by
        setting the state back to an empty string.
      </p>
    </form>
  )
}

function TodoItem({ todo, onDeleteTodo }) {
  return (
    <li className="todo-item">
      <span>{todo.text}</span>
      <button
        className="danger-button"
        type="button"
        onClick={() => onDeleteTodo(todo.id)}
      >
        Delete
      </button>
    </li>
  )
}

function TodoList({ todos, onDeleteTodo }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <h3>No todos yet</h3>
        <p>Add a todo with the form above to see it appear in this list.</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDeleteTodo={onDeleteTodo} />
      ))}
    </ul>
  )
}

function CodeNotes() {
  return (
    <section className="card notes-card">
      <p className="eyebrow">Key Ideas</p>
      <h2>Important Form Patterns</h2>
      <div className="note-grid">
        <article>
          <h3>Controlled input</h3>
          <code>value=&#123;todoText&#125;</code>
          <p>React state controls what appears inside the input.</p>
        </article>
        <article>
          <h3>Submit handler</h3>
          <code>event.preventDefault()</code>
          <p>The page does not refresh when the form is submitted.</p>
        </article>
        <article>
          <h3>Add to list</h3>
          <code>setTodos([...todos, newTodo])</code>
          <p>A new todo is added by creating a new array.</p>
        </article>
      </div>
    </section>
  )
}

function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [nextTodoId, setNextTodoId] = useState(4)

  function handleAddTodo(todoText) {
    const newTodo = {
      id: nextTodoId,
      text: todoText,
    }

    setTodos([...todos, newTodo])
    setNextTodoId(nextTodoId + 1)
  }

  function handleDeleteTodo(todoId) {
    const updatedTodos = todos.filter((todo) => todo.id !== todoId)
    setTodos(updatedTodos)
  }

  return (
    <main className="app">
      <PageHeader />
      <TopicList />

      <section className="card todo-card">
        <div className="section-heading">
          <p className="eyebrow">Todo Form</p>
          <h2>Build a Todo List</h2>
          <p>
            Type a todo, submit the form, and React will add it to the list.
            Click Delete to remove an item from state.
          </p>
        </div>

        <TodoForm onAddTodo={handleAddTodo} />

        <div className="todo-summary">
          <strong>{todos.length}</strong>
          <span>{todos.length === 1 ? 'todo item' : 'todo items'}</span>
        </div>

        <TodoList todos={todos} onDeleteTodo={handleDeleteTodo} />
      </section>

      <CodeNotes />
    </main>
  )
}

export default App
