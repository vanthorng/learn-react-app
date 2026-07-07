import { useEffect, useMemo, useState } from 'react'
import './App.css'

const apiTopics = [
  'Learn useEffect',
  'Fetch data from an API',
  'Show loading state',
  'Show error state',
  'Display API data in components',
  'Build a user list app',
  'Build a search app',
]

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users'

function PageHeader() {
  return (
    <section className="hero-card">
      <p className="eyebrow">Branch 06</p>
      <h1>API and Effects</h1>
      <p className="intro">
        In this branch, you will practice using <code>useEffect</code> to fetch
        data from an API, show loading and error states, render API data, and
        filter the result with a search input.
      </p>
    </section>
  )
}

function TopicList() {
  return (
    <section className="card">
      <div className="section-heading">
        <p className="eyebrow">API Checklist</p>
        <h2>What You Are Practicing</h2>
        <p>
          These topics match the API and effects skills in this branch. The user
          list below fetches real API data and lets you search through it.
        </p>
      </div>

      <ul className="topic-list">
        {apiTopics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </section>
  )
}

function SearchBox({ searchText, onSearchChange, resultCount }) {
  return (
    <div className="search-panel">
      <label htmlFor="user-search">Search users</label>
      <input
        id="user-search"
        type="search"
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by name, email, city, or company"
      />
      <p className="form-help">
        Showing {resultCount} {resultCount === 1 ? 'result' : 'results'}.
      </p>
    </div>
  )
}

function UserCard({ user }) {
  return (
    <article className="user-card">
      <div>
        <h3>{user.name}</h3>
        <p className="username">@{user.username}</p>
      </div>

      <dl className="user-details">
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{user.address.city}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{user.company.name}</dd>
        </div>
      </dl>
    </article>
  )
}

function UserList({ users }) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <h3>No users found</h3>
        <p>Try a different search word, like a name, city, email, or company.</p>
      </div>
    )
  }

  return (
    <div className="user-grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}

function CodeNotes() {
  return (
    <section className="card notes-card">
      <p className="eyebrow">Key Ideas</p>
      <h2>Important API Patterns</h2>
      <div className="note-grid">
        <article>
          <h3>Run code after render</h3>
          <code>useEffect(() =&gt; &#123; ... &#125;, [])</code>
          <p>The empty dependency array makes the effect run once on mount.</p>
        </article>
        <article>
          <h3>Track request status</h3>
          <code>setIsLoading(true)</code>
          <p>Loading and error state help the UI explain what is happening.</p>
        </article>
        <article>
          <h3>Render fetched data</h3>
          <code>users.map(...)</code>
          <p>After data is saved in state, components can display it.</p>
        </article>
      </div>
    </section>
  )
}

function App() {
  const [users, setUsers] = useState([])
  const [searchText, setSearchText] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const response = await fetch(USERS_API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('The API request failed. Please try again.')
        }

        const data = await response.json()
        setUsers(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErrorMessage(error.message)
        }
      } finally {
        setIsLoading(false)
      }
    }

    fetchUsers()

    return () => {
      controller.abort()
    }
  }, [])

  const filteredUsers = useMemo(() => {
    const searchValue = searchText.trim().toLowerCase()

    if (!searchValue) {
      return users
    }

    return users.filter((user) => {
      const searchableText = [
        user.name,
        user.username,
        user.email,
        user.address.city,
        user.company.name,
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(searchValue)
    })
  }, [searchText, users])

  return (
    <main className="app">
      <PageHeader />
      <TopicList />

      <section className="card user-list-card">
        <div className="section-heading">
          <p className="eyebrow">User List App</p>
          <h2>Fetch and Search API Data</h2>
          <p>
            This section fetches users from JSONPlaceholder when the component
            loads. Then React stores the result in state and displays it below.
          </p>
        </div>

        <SearchBox
          searchText={searchText}
          onSearchChange={setSearchText}
          resultCount={filteredUsers.length}
        />

        {isLoading && (
          <div className="status-card">
            <h3>Loading users...</h3>
            <p>React is waiting for the API response.</p>
          </div>
        )}

        {errorMessage && (
          <div className="status-card error-card">
            <h3>Something went wrong</h3>
            <p>{errorMessage}</p>
          </div>
        )}

        {!isLoading && !errorMessage && <UserList users={filteredUsers} />}
      </section>

      <CodeNotes />
    </main>
  )
}

export default App
