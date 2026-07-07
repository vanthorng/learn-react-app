function SkillCard({ number, title, summary, example }) {
  return (
    <article className="skill-card">
      <span className="skill-number">{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <code>{example}</code>
      </div>
    </article>
  )
}

export default SkillCard
