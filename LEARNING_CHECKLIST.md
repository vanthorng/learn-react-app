# Branch 06: API and Effects

Forms is complete. This branch teaches how React uses `useEffect` for side effects, how to fetch API data, and how to display loading, error, list, and search states.

## Checklist

- [ ] Learn useEffect
- [ ] Fetch data from an API
- [ ] Show loading state
- [ ] Show error state
- [ ] Display API data in components
- [ ] Build a user list app
- [ ] Build a search app

## Goal for this branch

By the end of this branch, you should be able to run code after a component renders, fetch data from an API, save API data in state, show different UI states while the request is loading or failing, and filter displayed data with a search input.

## Run the app

```bash
npm install
npm run dev
```

After running `npm run dev`, open the local URL shown in your terminal. It usually looks like `http://localhost:5173/`.

## Files to study

### `src/App.jsx`

This file now contains a small API and effects practice app:

- `useEffect` runs the API request after the component renders.
- `fetchUsers` gets user data from `https://jsonplaceholder.typicode.com/users`.
- `users` stores the API data in state.
- `isLoading` controls the loading message.
- `errorMessage` controls the error message.
- `UserList` displays API data with `.map()`.
- `SearchBox` stores search input in state.
- `filteredUsers` filters the API data by name, username, email, city, or company.
- `AbortController` cleans up the fetch request if the component unmounts.

### `src/App.css`

This file styles the search box, loading state, error state, user cards, and notes section.

## What to practice

1. Open `src/App.jsx`.
2. Find the `useEffect` code.
3. Change the API URL temporarily to a wrong URL and check the error state.
4. Change it back to `https://jsonplaceholder.typicode.com/users`.
5. Search for a user name, city, or company.
6. Add one more detail to each `UserCard`, like phone or website.
7. Create a reload button that runs the fetch request again.
8. Build a second search app using posts from `https://jsonplaceholder.typicode.com/posts`.

## Key code examples

### Run an effect once

```jsx
useEffect(() => {
  // code here runs after the component renders
}, [])
```

### Fetch API data

```jsx
const response = await fetch('https://jsonplaceholder.typicode.com/users')
const data = await response.json()
setUsers(data)
```

### Show loading state

```jsx
const [isLoading, setIsLoading] = useState(true)
```

### Show error state

```jsx
const [errorMessage, setErrorMessage] = useState('')
```

### Display API data

```jsx
users.map((user) => <UserCard key={user.id} user={user} />)
```

### Filter search results

```jsx
users.filter((user) => user.name.toLowerCase().includes(searchText.toLowerCase()))
```
