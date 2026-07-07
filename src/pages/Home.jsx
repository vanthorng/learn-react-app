import PageHeader from '../components/PageHeader'
import TopicList from '../components/TopicList'
import { routingTopics } from '../data/dashboardData'

function Home() {
  return (
    <>
      <PageHeader eyebrow="React Router" title="Build a Multi-Page React App">
        This branch teaches routing, layouts, navigation, pages, folders, and reusable components.
      </PageHeader>

      <section className="card">
        <div className="section-heading">
          <h2>What You Are Practicing</h2>
          <p>Each item below maps to one routing skill you should understand before moving on.</p>
        </div>
        <TopicList topics={routingTopics} />
      </section>
    </>
  )
}

export default Home
