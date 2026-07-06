# Branch 04: Rendering Data

React Core Basics are complete. This branch teaches how React renders data from arrays and how components communicate with each other.

## Checklist

- [ ] Show a list using `.map()`
- [ ] Add a unique `key` to list items
- [ ] Use conditional rendering
- [ ] Show and hide content
- [ ] Build reusable components
- [ ] Pass functions as props
- [ ] Lift state up

## Goal for this branch

By the end of this branch, you should be able to render an array of data, display different UI based on state, reuse the same component many times, and update parent state from a child component.

## Run the app

```bash
npm install
npm run dev
```

After running `npm run dev`, open the local URL shown in your terminal. It usually looks like `http://localhost:5173/`.

## Files to study

### `src/App.jsx`

This file now contains a small rendering-data practice app:

- `renderingTopics` is an array of topic objects.
- `TopicCard` is reused for each topic.
- `renderingTopics.map(...)` renders the topic list.
- `key={topic.id}` gives each list item a unique key.
- `TopicDetails` uses conditional rendering.
- `showDetails` controls show/hide behavior.
- `TaskItem` receives a function prop named `onToggleComplete`.
- `practiceTasks` state is lifted up into the parent `App` component.

### `src/App.css`

This file styles the topic cards, details panel, buttons, and task tracker.

## What to practice

1. Open `src/App.jsx`.
2. Add one more object to the `renderingTopics` array.
3. Make sure the new object has a unique `id`.
4. Change the starting value of `showDetails` from `true` to `false`.
5. Add one more task to `initialPracticeTasks`.
6. Click the task buttons and notice how the parent state updates.
7. Create one more reusable component for a small message or note.

## Key code examples

### Render a list with `.map()`

```jsx
{renderingTopics.map((topic) => (
  <TopicCard key={topic.id} topic={topic} />
))}
```

### Conditional rendering

```jsx
{showDetails ? <TopicDetails topic={selectedTopic} /> : null}
```

### Pass a function as a prop

```jsx
<TaskItem onToggleComplete={handleToggleTask} />
```

### Lift state up

```jsx
const [practiceTasks, setPracticeTasks] = useState(initialPracticeTasks)
```
