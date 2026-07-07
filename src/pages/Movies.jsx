import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'
import { movies } from '../data/capstoneData'

function Movies() {
  const [search, setSearch] = useState('')
  const filteredMovies = movies.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <PageHeader eyebrow="Movie Search App" title="Search Movies">
        This page practices controlled search input, derived data, and empty states.
      </PageHeader>

      <Card title="Find a movie">
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title" />

        <div className="result-grid">
          {filteredMovies.map((movie) => (
            <article className="result-card" key={movie.id}>
              <h3>{movie.title}</h3>
              <p>{movie.genre} · {movie.year}</p>
            </article>
          ))}
        </div>

        {filteredMovies.length === 0 && <p className="empty-state">No movies found.</p>}
      </Card>
    </>
  )
}

export default Movies
