import { useState } from 'react'
import './App.css'

function PageHeader({ learnerName, currentBranch }) {
  return (
    <section className="hero-card">
      <p className="eyebrow">{currentBranch}</p>
      <h1>React Core Basics</h1>
      <p className="intro">
        Nice progress, {learnerName}. This branch teaches the React ideas you will use
        every day: components, JSX, CSS, props, events, state, and a counter app.
      </p>
    </section>
  )
}

function ConceptCard({ title, description, example }) {
  return (
    <article className="concept-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <code>{example}</code>
    </article>
  )
}

function PracticeButton() {
  const [message, setMessage] = useState('Click the button to change this text.')

  function handlePracticeClick() {
    setMessage('Great job! You handled a button click with React.')
  }

  return (
    <section className="card practice-card">
      <div>
        <p className="eyebrow">Button Click</p>
        <h2>Render Dynamic Text</h2>
        <p>{message}</p>
      </div>
      <button type="button" onClick={handlePracticeClick}>
        Practice click
      </button>
    </section>
  )
}

function CounterApp() {
  const [count, setCount] = useState(0)

  function increaseCount() {
    setCount(count + 1)
  }

  function decreaseCount() {
    setCount(count - 1)
  }

  function resetCount() {
    setCount(0)
  }

  return (
    <section className="card counter-card">
      <div>
        <p className="eyebrow">useState</p>
        <h2>Counter App</h2>
        <p>
          The number below is stored in React state. When state changes, React updates
          the screen automatically.
        </p>
      </div>

      <div className="counter-display" aria-live="polite">
        {count}
      </div>

      <div className="button-group">
        <button type="button" onClick={decreaseCount}>
          - Decrease
        </button>
        <button type="button" onClick={resetCount}>
          Reset
        </button>
        <button type="button" onClick={increaseCount}>
          + Increase
        </button>
      </div>
    </section>
  )
}

function App() {
  const learnerName = 'React Learner'
  const currentBranch = 'Branch 03'

  const coreBasics = [
    {
      title: 'Component',
      description: 'A component is a reusable function that returns JSX.',
      example: '<PageHeader />',
    },
    {
      title: 'JSX',
      description: 'JSX lets you write HTML-like markup inside JavaScript.',
      example: '<h1>Hello React</h1>',
    },
    {
      title: 'CSS className',
      description: 'React uses className instead of the HTML class attribute.',
      example: 'className="card"',
    },
    {
      title: 'Props',
      description: 'Props pass data from a parent component to a child component.',
      example: 'title="Component"',
    },
    {
      title: 'Events',
      description: 'Events let the user interact with your app.',
      example: 'onClick={handleClick}',
    },
    {
      title: 'State',
      description: 'State stores data that can change while the app is running.',
      example: 'const [count, setCount] = useState(0)',
    },
  ]

  return (
    <main className="app">
      <PageHeader learnerName={learnerName} currentBranch={currentBranch} />

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">Core Ideas</p>
          <h2>What You Are Learning</h2>
          <p>
            Each card below is created from an array with <code>.map()</code>. The card
            receives its text through props.
          </p>
        </div>

        <div className="concept-grid">
          {coreBasics.map((concept) => (
            <ConceptCard
              key={concept.title}
              title={concept.title}
              description={concept.description}
              example={concept.example}
            />
          ))}
        </div>
      </section>

      <PracticeButton />
      <CounterApp />
    </main>
  )
}

export default App
