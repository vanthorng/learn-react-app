import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'

function Home() {
  return (
    <>
      <PageHeader eyebrow="Full React Practice" title="StudyHub Capstone App">
        A complete mini app that combines routing, forms, state, reusable components, API fetching, search, and clean folders.
      </PageHeader>

      <Card title="What this capstone reviews">
        <ul className="topic-list">
          <li>Props vs state</li>
          <li>Controlled forms</li>
          <li>Reusable UI components</li>
          <li>API fetching with useEffect</li>
          <li>Loading, error, and empty states</li>
          <li>Multiple routed pages</li>
        </ul>
      </Card>
    </>
  )
}

export default Home
