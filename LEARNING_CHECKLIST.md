# Branch 03: React Core Basics

JavaScript Basics and React Setup are complete. This branch starts the core React concepts you will use in almost every app.

## Checklist

- [ ] Learn what a component is
- [ ] Create your first component
- [ ] Use JSX
- [ ] Add CSS to a component
- [ ] Pass data with props
- [ ] Render dynamic text
- [ ] Handle button clicks
- [ ] Use `useState`
- [ ] Build a counter app

## Goal for this branch

By the end of this branch, you should understand how to split UI into components, pass data into components, react to clicks, and update the screen with state.

## Run the app

```bash
npm install
npm run dev
```

After running `npm run dev`, open the local URL shown in your terminal. It usually looks like `http://localhost:5173/`.

## Files to study

### `src/App.jsx`

This file now contains several beginner components:

- `PageHeader` shows a reusable header component.
- `ConceptCard` receives data with props.
- `PracticeButton` handles a button click and renders dynamic text.
- `CounterApp` uses `useState` to build a counter.
- `App` renders all components together.

### `src/App.css`

This file styles the components with CSS classes such as `hero-card`, `concept-card`, `practice-card`, and `counter-card`.

## What to practice

1. Open `src/App.jsx`.
2. Find the `PageHeader` component.
3. Change `learnerName` to your name.
4. Add one more object to the `coreBasics` array.
5. Change the text inside `handlePracticeClick`.
6. Make the counter start from `5` instead of `0`.
7. Add a new button that increases the count by `10`.

## Key code examples

### Component

```jsx
function PageHeader({ learnerName }) {
  return <h1>Hello, {learnerName}</h1>
}
```

### Props

```jsx
<PageHeader learnerName="React Learner" />
```

### Click event

```jsx
<button type="button" onClick={handlePracticeClick}>
  Practice click
</button>
```

### useState

```jsx
const [count, setCount] = useState(0)
```
