# Branch 02: React Setup

JavaScript Basics is complete. This branch starts the React setup stage.

## Checklist

- [ ] Install Node.js
- [x] Create a React app with Vite
- [ ] Run the development server
- [ ] Open the app in browser
- [ ] Understand the `src` folder
- [ ] Understand `App.jsx`
- [ ] Understand `main.jsx`

## Goal for this branch

By the end of this branch, you should understand how the React project starts, which files matter first, and how to run the app locally.

## Run the app

```bash
npm install
npm run dev
```

After running `npm run dev`, open the local URL shown in your terminal. It usually looks like `http://localhost:5173/`.

## Files to understand

### `index.html`

This file contains the root HTML element:

```html
<div id="root"></div>
```

React uses this element as the place where the app will appear.

### `src/main.jsx`

This is the React entry file. It imports `App.jsx`, finds the `root` element from `index.html`, and renders the app.

### `src/App.jsx`

This is the main app component. For now, it shows the React Setup checklist and explains the important files.

### `src` folder

Most of your React code lives inside `src`. Components, CSS, data files, and assets usually go here.

## Practice tasks

1. Run `npm install`.
2. Run `npm run dev`.
3. Open the browser URL from Vite.
4. Open `src/main.jsx` and explain what each import does.
5. Open `src/App.jsx` and change the learner name.
6. Add one more item to the setup checklist.
