# Branch 07: Routing and Real Apps

API and Effects is complete. This branch teaches how to create a multi-page React app with React Router, navigation links, a shared layout, reusable UI components, and organized folders.

## Checklist

- [ ] Install React Router
- [ ] Create multiple pages
- [ ] Add navigation links
- [ ] Create a layout component
- [ ] Build a simple dashboard
- [ ] Organize files into folders
- [ ] Create reusable UI components

## Goal for this branch

By the end of this branch, you should understand how React Router makes a single React app feel like it has multiple pages. You should also be comfortable organizing a React project into `pages`, `components`, and `data` folders.

## Run the app

```bash
npm install
npm run dev
```

After running `npm run dev`, open the local URL shown in your terminal. It usually looks like `http://localhost:5173/`.

## Git commands for this branch

```bash
git checkout 06-api-and-effects
git checkout -b 07-routing-and-real-apps
npm install react-router-dom
git add .
git commit -m "Add routing and real apps lesson"
```

## Files to study

### `src/App.jsx`

This file creates the router with `createBrowserRouter` and renders it with `RouterProvider`.

### `src/components/Layout.jsx`

This file contains the shared app layout, the navigation links, and `<Outlet />`, which is where the active page renders.

### `src/pages/`

This folder contains separate page components:

- `Home.jsx`
- `Dashboard.jsx`
- `Projects.jsx`
- `About.jsx`

### `src/components/`

This folder contains reusable UI components:

- `Layout.jsx`
- `PageHeader.jsx`
- `StatCard.jsx`
- `TopicList.jsx`

### `src/data/dashboardData.js`

This file stores reusable arrays for topics, dashboard stats, and activity list items.

## What to practice

1. Click each navigation link and notice that the URL changes.
2. Open `src/App.jsx` and study the route objects.
3. Open `src/components/Layout.jsx` and find `<Outlet />`.
4. Add a new page called `Settings.jsx`.
5. Add a new navigation link for `/settings`.
6. Create a reusable `Button` or `Card` component.
7. Add one more dashboard stat in `src/data/dashboardData.js`.
8. Move repeated card markup into a reusable component.

## Key code examples

### Create a router

```jsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'dashboard', element: <Dashboard /> },
    ],
  },
])
```

### Render the router

```jsx
<RouterProvider router={router} />
```

### Add navigation links

```jsx
<NavLink to="/dashboard">Dashboard</NavLink>
```

### Render the active child page

```jsx
<Outlet />
```
