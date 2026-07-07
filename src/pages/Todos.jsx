import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

function Todos() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState(['Review routing', 'Practice API states'])

  function handleSubmit(event) {
    event.preventDefault()
    if (!task.trim()) return
    setTodos([...todos, task.trim()])
    setTask('')
  }

  function deleteTodo(todoToDelete) {
    setTodos(todos.filter((todo) => todo !== todoToDelete))
  }

  return (
    <>
      <PageHeader eyebrow="Controlled Forms" title="Todo Practice">
        Input value lives in state, submit adds a todo, and the form clears after submit.
      </PageHeader>

      <Card title="Add a task">
        <form className="inline-form" onSubmit={handleSubmit}>
          <input value={task} onChange={(event) => setTask(event.target.value)} placeholder="Type a task" />
          <Button>Add</Button>
        </form>

        <ul className="item-list">
          {todos.map((todo) => (
            <li key={todo}>
              <span>{todo}</span>
              <Button type="button" variant="secondary" onClick={() => deleteTodo(todo)}>Delete</Button>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}

export default Todos
