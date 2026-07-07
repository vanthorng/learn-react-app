import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'
import { dashboardStats } from '../data/capstoneData'

function Dashboard() {
  return (
    <>
      <PageHeader eyebrow="Dashboard App" title="Project Dashboard">
        This page uses reusable stat cards and shared layout patterns.
      </PageHeader>

      <div className="stats-grid">
        {dashboardStats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>

      <Card title="Folder structure practice">
        <pre>{`src/
  components/
  components/ui/
  data/
  pages/
  App.jsx`}</pre>
      </Card>
    </>
  )
}

export default Dashboard
