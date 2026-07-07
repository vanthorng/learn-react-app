import PageHeader from '../components/PageHeader'

function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="How This App Is Organized">
        This page explains the folder structure used in this branch.
      </PageHeader>

      <section className="card folder-card">
        <h2>Folder structure</h2>
        <pre>{`src/
  components/
    Layout.jsx
    PageHeader.jsx
    StatCard.jsx
    TopicList.jsx
  data/
    dashboardData.js
  pages/
    Home.jsx
    Dashboard.jsx
    Projects.jsx
    About.jsx
  App.jsx
  main.jsx`}</pre>
      </section>
    </>
  )
}

export default About
