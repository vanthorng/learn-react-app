import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import SkillCard from '../components/ui/SkillCard'
import Button from '../components/ui/Button'
import { finalSkills } from '../data/finalSkills'

const reusableProfiles = [
  { id: 1, name: 'Sokha', role: 'Frontend learner' },
  { id: 2, name: 'Dara', role: 'React builder' },
  { id: 3, name: 'Mina', role: 'UI practice partner' },
]

function MiniProfile({ name, role }) {
  return (
    <article className="mini-card">
      <h3>{name}</h3>
      <p>{role}</p>
      <strong>Passed by props</strong>
    </article>
  )
}

function FinalSkills() {
  const [name, setName] = useState('React Learner')
  const [selectedSkill, setSelectedSkill] = useState(finalSkills[0])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Could not load users')
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
    return () => controller.abort()
  }, [])

  return (
    <>
      <PageHeader eyebrow="Branch 09" title="Final Skills Review">
        Review the core React skills you should understand before building larger real apps.
      </PageHeader>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">Core concepts</p>
          <h2>Five skills to explain in your own words</h2>
          <p>Each card gives you the simple meaning and a small code clue to remember it.</p>
        </div>

        <div className="skill-grid">
          {finalSkills.map((skill, index) => (
            <SkillCard key={skill.id} number={index + 1} {...skill} />
          ))}
        </div>
      </section>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">Props vs state</p>
          <h2>State changes here, props display there</h2>
          <p>The input below is state. The profile cards below reuse one component with different props.</p>
        </div>

        <form className="inline-form" onSubmit={(event) => event.preventDefault()}>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Type your name" />
          <Button type="button" onClick={() => setName('React Learner')}>Reset</Button>
        </form>

        <div className="result-card review-card">
          <h3>Hello, {name || 'friend'}!</h3>
          <p>This text updates because the input is controlled by state.</p>
        </div>

        <div className="mini-grid">
          {reusableProfiles.map((profile) => (
            <MiniProfile key={profile.id} name={profile.name} role={profile.role} />
          ))}
        </div>
      </section>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">API and routing</p>
          <h2>Fetch data, then move between pages</h2>
          <p>This page fetches three users with useEffect. The navbar is your routing practice.</p>
        </div>

        {loading && <p className="status-text">Loading users...</p>}
        {error && <p className="error-text">{error}</p>}
        {!loading && !error && (
          <div className="mini-grid">
            {users.map((user) => (
              <article className="mini-card" key={user.id}>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <strong>{user.company.name}</strong>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">Self check</p>
          <h2>Choose a skill and explain it</h2>
          <p>Click a concept, then say out loud what it means and where you used it in this app.</p>
        </div>

        <div className="button-row">
          {finalSkills.map((skill) => (
            <Button
              key={skill.id}
              variant={selectedSkill.id === skill.id ? 'primary' : 'secondary'}
              onClick={() => setSelectedSkill(skill)}
            >
              {skill.title}
            </Button>
          ))}
        </div>

        <div className="result-card review-card">
          <h3>{selectedSkill.title}</h3>
          <p>{selectedSkill.summary}</p>
          <code>{selectedSkill.example}</code>
        </div>
      </section>
    </>
  )
}

export default FinalSkills
