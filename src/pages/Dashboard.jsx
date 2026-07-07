import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { activities, stats } from '../data/dashboardData'

function Dashboard() {
  return (
    <>
      <PageHeader eyebrow="Dashboard" title="Simple Dashboard">
        This page shows how a real app can combine reusable cards, shared data, and a route-based layout.
      </PageHeader>

      <section className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.id} label={stat.label} value={stat.value} />
        ))}
      </section>

      <section className="card">
        <div className="section-heading">
          <h2>Recent Activity</h2>
          <p>These list items are rendered from an array, just like data in real apps.</p>
        </div>

        <ul className="activity-list">
          {activities.map((activity) => (
            <li key={activity}>{activity}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default Dashboard
