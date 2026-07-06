import './App.css'

function App() {
  const learnerName = 'React Learner'

  const setupChecklist = [
    {
      task: 'Install Node.js',
      detail: 'Node.js gives you npm, which lets you install and run React tools.',
    },
    {
      task: 'Create a React app with Vite',
      detail: 'Vite creates a fast React starter project with a simple folder structure.',
    },
    {
      task: 'Run the development server',
      detail: 'The dev server watches your files and updates the browser while you code.',
    },
    {
      task: 'Open the app in browser',
      detail: 'Vite shows a local URL, usually http://localhost:5173/.',
    },
    {
      task: 'Understand the src folder',
      detail: 'Most React code, CSS, images, data, and components live inside src.',
    },
    {
      task: 'Understand App.jsx',
      detail: 'App.jsx is the main component you edit first when learning React.',
    },
    {
      task: 'Understand main.jsx',
      detail: 'main.jsx connects React to the root element in index.html.',
    },
  ]

  const importantFiles = [
    {
      path: 'index.html',
      purpose: 'Contains <div id="root"></div>, where React places the app.',
    },
    {
      path: 'src/main.jsx',
      purpose: 'Imports React, imports App, and renders App into the root element.',
    },
    {
      path: 'src/App.jsx',
      purpose: 'The main app component. This is the file you are reading now.',
    },
    {
      path: 'src/App.css',
      purpose: 'Styles only for the App component layout.',
    },
    {
      path: 'src/index.css',
      purpose: 'Global styles used by the whole project.',
    },
  ]

  return (
    <main className="app">
      <section className="hero-card">
        <p className="eyebrow">Branch 02</p>
        <h1>React Setup</h1>
        <p className="intro">
          Great work, {learnerName}. JavaScript Basics is complete. Now learn how this
          React + Vite project starts and where your code lives.
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Setup Checklist</h2>
          <ul className="checklist">
            {setupChecklist.map(({ task, detail }) => (
              <li key={task}>
                <strong>{task}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Run the Project</h2>
          <p>Use these commands in the project folder:</p>

          <ol className="command-list">
            <li>
              <code>npm install</code>
            </li>
            <li>
              <code>npm run dev</code>
            </li>
          </ol>

          <p>
            When Vite starts, open the local URL from your terminal in the browser.
          </p>
        </div>
      </section>

      <section className="card">
        <h2>Important Files</h2>
        <div className="file-list">
          {importantFiles.map(({ path, purpose }) => (
            <article className="file-card" key={path}>
              <code>{path}</code>
              <p>{purpose}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
