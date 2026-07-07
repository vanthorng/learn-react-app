function ProjectPanel({ title, description, children }) {
  return (
    <section className="card practice-panel">
      <div className="section-heading">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {children}
    </section>
  )
}

export default ProjectPanel
