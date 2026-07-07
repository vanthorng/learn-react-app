import PageHeader from '../components/PageHeader'

const projects = [
  { name: 'Todo App', status: 'Completed forms practice' },
  { name: 'User List App', status: 'Completed API and effects practice' },
  { name: 'Dashboard App', status: 'Practicing routing and layout' },
  { name: 'Practice Projects', status: 'Counter, todo, profile, products, weather, movies, and dashboard' },
]

function Projects() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Project Pages">
        This route is another page. In real apps, each page usually lives in its own file.
      </PageHeader>

      <section className="project-grid">
        {projects.map((project) => (
          <article className="card project-card" key={project.name}>
            <h2>{project.name}</h2>
            <p>{project.status}</p>
          </article>
        ))}
      </section>
    </>
  )
}

export default Projects
