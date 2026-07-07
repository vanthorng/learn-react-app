import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import Button from '../components/ui/Button'
import ProjectPanel from '../components/ui/ProjectPanel'
import { products } from '../data/products'

const starterTodos = [
  { id: 1, text: 'Review props and state' },
  { id: 2, text: 'Build one small project' },
]

function CounterApp() {
  const [count, setCount] = useState(0)

  return (
    <ProjectPanel title="Counter app" description="Practice state updates with increment, decrement, and reset buttons.">
      <div className="counter-box">
        <strong>{count}</strong>
        <div className="button-row">
          <Button onClick={() => setCount(count - 1)} variant="secondary">Decrease</Button>
          <Button onClick={() => setCount(0)} variant="secondary">Reset</Button>
          <Button onClick={() => setCount(count + 1)}>Increase</Button>
        </div>
      </div>
    </ProjectPanel>
  )
}

function TodoApp() {
  const [todos, setTodos] = useState(starterTodos)
  const [todoText, setTodoText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!todoText.trim()) return
    setTodos([...todos, { id: Date.now(), text: todoText.trim() }])
    setTodoText('')
  }

  return (
    <ProjectPanel title="Todo app" description="Practice controlled inputs, form submit, rendering lists, and deleting items.">
      <form className="inline-form" onSubmit={handleSubmit}>
        <input value={todoText} onChange={(event) => setTodoText(event.target.value)} placeholder="Add a todo" />
        <Button type="submit">Add</Button>
      </form>
      <ul className="item-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <Button variant="secondary" onClick={() => setTodos(todos.filter((item) => item.id !== todo.id))}>Delete</Button>
          </li>
        ))}
      </ul>
    </ProjectPanel>
  )
}

function ProfileCardApp() {
  return (
    <ProjectPanel title="Profile card app" description="Practice reusable card UI with props-style data.">
      <article className="profile-card">
        <div className="avatar">R</div>
        <div>
          <h3>React Learner</h3>
          <p>Frontend student building real projects step by step.</p>
          <div className="tag-row">
            <span>React</span>
            <span>Routing</span>
            <span>APIs</span>
          </div>
        </div>
      </article>
    </ProjectPanel>
  )
}

function ProductListApp() {
  const [query, setQuery] = useState('')

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <ProjectPanel title="Product list app" description="Practice data arrays, search filtering, and component lists.">
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
      <div className="mini-grid">
        {filteredProducts.map((product) => (
          <article className="mini-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <strong>${product.price}</strong>
          </article>
        ))}
      </div>
    </ProjectPanel>
  )
}

function WeatherApp() {
  const [city, setCity] = useState('Phnom Penh')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchWeather() {
      try {
        setLoading(true)
        setError('')
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`, {
          signal: controller.signal,
        })
        const geoData = await geoResponse.json()
        const location = geoData.results?.[0]
        if (!location) throw new Error('City not found')

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`,
          { signal: controller.signal },
        )
        const weatherData = await weatherResponse.json()
        setWeather({ location: location.name, country: location.country, ...weatherData.current_weather })
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
    return () => controller.abort()
  }, [city])

  return (
    <ProjectPanel title="Weather app" description="Practice useEffect, fetching data, loading, and error states.">
      <div className="button-row">
        {['Phnom Penh', 'Tokyo', 'London'].map((name) => (
          <Button key={name} variant={city === name ? 'primary' : 'secondary'} onClick={() => setCity(name)}>{name}</Button>
        ))}
      </div>
      {loading && <p className="status-text">Loading weather...</p>}
      {error && <p className="error-text">{error}</p>}
      {weather && !loading && !error && (
        <div className="result-card">
          <h3>{weather.location}, {weather.country}</h3>
          <p>{weather.temperature}°C with wind speed {weather.windspeed} km/h</p>
        </div>
      )}
    </ProjectPanel>
  )
}

function MovieSearchApp() {
  const [query, setQuery] = useState('batman')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchMovies() {
      if (!query.trim()) return
      try {
        setLoading(true)
        setError('')
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Could not fetch shows')
        const data = await response.json()
        setMovies(data.slice(0, 6))
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
    return () => controller.abort()
  }, [query])

  return (
    <ProjectPanel title="Movie search app" description="Practice search input with API results displayed in cards.">
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search shows" />
      {loading && <p className="status-text">Searching...</p>}
      {error && <p className="error-text">{error}</p>}
      <div className="mini-grid">
        {movies.map(({ show }) => (
          <article className="mini-card" key={show.id}>
            <h3>{show.name}</h3>
            <p>{show.genres.length ? show.genres.join(', ') : 'No genre listed'}</p>
            <strong>{show.rating.average ? `${show.rating.average}/10` : 'No rating'}</strong>
          </article>
        ))}
      </div>
    </ProjectPanel>
  )
}

function DashboardApp() {
  const stats = useMemo(() => [
    { label: 'Projects', value: 7 },
    { label: 'Reusable components', value: 2 },
    { label: 'API apps', value: 2 },
  ], [])

  return (
    <ProjectPanel title="Dashboard app" description="Practice combining multiple reusable cards into one page.">
      <div className="stats-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </ProjectPanel>
  )
}

function PracticeProjects() {
  return (
    <>
      <PageHeader eyebrow="Branch 08" title="Practice Projects">
        Build small apps that combine state, props, forms, effects, APIs, routing, folders, and reusable components.
      </PageHeader>

      <CounterApp />
      <TodoApp />
      <ProfileCardApp />
      <ProductListApp />
      <WeatherApp />
      <MovieSearchApp />
      <DashboardApp />
    </>
  )
}

export default PracticeProjects
