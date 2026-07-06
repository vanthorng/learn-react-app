# Branch 05: Forms

Rendering Data is complete. This branch teaches how React handles forms, controlled inputs, submit events, and todo list updates.

## Checklist

- [ ] Create an input field
- [ ] Store input value in state
- [ ] Handle form submit
- [ ] Clear input after submit
- [ ] Build a todo form
- [ ] Add items to a todo list
- [ ] Delete todo items

## Goal for this branch

By the end of this branch, you should be able to type into an input, save the input value in React state, submit a form without refreshing the page, clear the input after submit, add new todo items, and delete todo items.

## Run the app

```bash
npm install
npm run dev
```

After running `npm run dev`, open the local URL shown in your terminal. It usually looks like `http://localhost:5173/`.

## Files to study

### `src/App.jsx`

This file now contains a small forms practice app:

- `TodoForm` creates a controlled input field.
- `todoText` stores the input value in state.
- `onChange` updates state every time you type.
- `handleSubmit` uses `event.preventDefault()` to stop the page from refreshing.
- `onAddTodo(trimmedTodoText)` sends the new todo text to the parent component.
- `setTodoText('')` clears the input after submit.
- `todos` stores the todo list in parent state.
- `handleDeleteTodo` removes todo items with `.filter()`.
- `TodoList` and `TodoItem` are reusable components.

### `src/App.css`

This file styles the form, input, todo list, delete button, and notes section.

## What to practice

1. Open `src/App.jsx`.
2. Find the `TodoForm` component.
3. Type in the input and notice how `todoText` changes with `onChange`.
4. Submit the form and notice that the page does not refresh.
5. Add three new todo items.
6. Delete one todo item.
7. Change the placeholder text in the input.
8. Add one more field, like a todo category or priority.

## Key code examples

### Store input value in state

```jsx
const [todoText, setTodoText] = useState('')
```

### Update state when typing

```jsx
<input
  value={todoText}
  onChange={(event) => setTodoText(event.target.value)}
/>
```

### Handle form submit

```jsx
function handleSubmit(event) {
  event.preventDefault()
  onAddTodo(todoText)
  setTodoText('')
}
```

### Add an item to a list

```jsx
setTodos([...todos, newTodo])
```

### Delete an item from a list

```jsx
setTodos(todos.filter((todo) => todo.id !== todoId))
```
