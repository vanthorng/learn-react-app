import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'

const checklist = [
  'Run npm run lint and fix warnings',
  'Run npm run build before deploying',
  'Preview the production build with npm run preview',
  'Check mobile layout in the browser dev tools',
  'Deploy the dist folder to Netlify, Vercel, or another static host',
]

function Deploy() {
  return (
    <>
      <PageHeader eyebrow="Polish and Deploy" title="Make the app production ready">
        This page reviews the final cleanup steps before sharing a React app online.
      </PageHeader>

      <div className="project-grid two-columns">
        <Card title="Production commands">
          <pre>{`npm install
npm run lint
npm run build
npm run preview`}</pre>
        </Card>

        <Card title="Deploy settings">
          <ul className="item-list compact-list">
            <li><span>Build command</span><strong>npm run build</strong></li>
            <li><span>Output folder</span><strong>dist</strong></li>
            <li><span>SPA fallback</span><strong>public/_redirects</strong></li>
          </ul>
        </Card>
      </div>

      <Card title="Final launch checklist">
        <ul className="topic-list launch-list">
          {checklist.map((item) => (
            <li key={item}>✅ {item}</li>
          ))}
        </ul>
      </Card>
    </>
  )
}

export default Deploy
