import { useState } from 'react'
import './App.css'

const renderingTopics = [
  {
    id: 1,
    title: 'List Rendering',
    goal: 'Use .map() to turn an array into React elements.',
    example: 'topics.map((topic) => <TopicCard />)',
  },
  {
    id: 2,
    title: 'Unique Keys',
    goal: 'Give every list item a stable key so React can track updates.',
    example: 'key={topic.id}',
  },
  {
    id: 3,
    title: 'Conditional Rendering',
    goal: 'Show different UI when a value is true, false, or missing.',
    example: '{selectedTopic ? <Panel /> : <EmptyState />}',
  },
  {
    id: 4,
    title: 'Reusable Components',
    goal: 'Create one component and reuse it with different props.',
    example: '<TopicCard title="Keys" />',
  },
  {
    id: 5,
    title: 'Function Props',
    goal: 'Pass a function to a child component so the child can send actions up.',
    example: 'onSelect={handleSelectTopic}',
  },
  {
    id: 6,
    title: 'Lift State Up',
    goal: 'Keep shared state in the parent component that needs to control it.',
    example: 'const [tasks, setTasks] = useState(...)',
  },
]

const initialPracticeTasks = [
  {
    id: 101,
    name: 'Render the topic cards with .map()',
    isComplete: true,
  },
  {
    id: 102,
    name: 'Use topic.id as the unique key',
    isComplete: true,
  },
  {
    id: 103,
    name: 'Click a topic to render dynamic details',
    isComplete: false,
  },
  {
    id: 104,
    name: 'Hide and show the details panel',
    isComplete: false,
  },
  {
    id: 105,
    name: 'Toggle tasks from a reusable TaskItem component',
    isComplete: false,
  },
]

function PageHeader({ currentBranch }) {
  return (
    <section className="hero-card">
      <p className="eyebrow">{currentBranch}</p>
      <h1>Rendering Data</h1>
      <p className="intro">
        In this branch, you will practice rendering arrays, using unique keys,
        showing conditional UI, passing functions as props, and lifting state up.
      </p>
    </section>
  )
}

function TopicCard({ topic, isSelected, onSelect }) {
  return (
    <article className={isSelected ? 'topic-card selected' : 'topic-card'}>
      <h3>{topic.title}</h3>
      <p>{topic.goal}</p>
      <code>{topic.example}</code>
      <button type="button" onClick={() => onSelect(topic.id)}>
        {isSelected ? 'Selected' : 'View topic'}
      </button>
    </article>
  )
}

function TopicDetails({ topic }) {
  if (!topic) {
    return (
      <div className="empty-state">
        <h3>No topic selected yet</h3>
        <p>Click any topic card above to render details here.</p>
      </div>
    )
  }

  return (
    <div className="details-card">
      <p className="eyebrow">Conditional Rendering</p>
      <h2>{topic.title}</h2>
      <p>{topic.goal}</p>
      <code>{topic.example}</code>
    </div>
  )
}

function ProgressSummary({ tasks }) {
  const completedCount = tasks.filter((task) => task.isComplete).length

  return (
    <div className="progress-summary">
      <span>{completedCount}</span>
      <p>
        of {tasks.length} practice tasks complete
      </p>
    </div>
  )
}

function TaskItem({ task, onToggleComplete }) {
  return (
    <li className={task.isComplete ? 'task-item complete' : 'task-item'}>
      <span>{task.name}</span>
      <button type="button" onClick={() => onToggleComplete(task.id)}>
        {task.isComplete ? 'Mark not done' : 'Mark done'}
      </button>
    </li>
  )
}

function App() {
  const [selectedTopicId, setSelectedTopicId] = useState(renderingTopics[0].id)
  const [showDetails, setShowDetails] = useState(true)
  const [practiceTasks, setPracticeTasks] = useState(initialPracticeTasks)

  const selectedTopic = renderingTopics.find((topic) => topic.id === selectedTopicId)

  function handleSelectTopic(topicId) {
    setSelectedTopicId(topicId)
    setShowDetails(true)
  }

  function handleToggleTask(taskId) {
    const updatedTasks = practiceTasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isComplete: !task.isComplete }
      }

      return task
    })

    setPracticeTasks(updatedTasks)
  }

  return (
    <main className="app">
      <PageHeader currentBranch="Branch 04" />

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">.map() and keys</p>
          <h2>Show a List of Topics</h2>
          <p>
            The cards below come from the <code>renderingTopics</code> array. Each
            card uses <code>key=&#123;topic.id&#125;</code> so React can identify it.
          </p>
        </div>

        <div className="topic-grid">
          {renderingTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isSelected={topic.id === selectedTopicId}
              onSelect={handleSelectTopic}
            />
          ))}
        </div>
      </section>

      <section className="card split-card">
        <div>
          <p className="eyebrow">Show / Hide</p>
          <h2>Render Details When Needed</h2>
          <p>
            This section uses conditional rendering. The panel appears only when
            <code>showDetails</code> is true.
          </p>
          <button type="button" onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
        </div>

        {showDetails ? <TopicDetails topic={selectedTopic} /> : null}
      </section>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">Lift State Up</p>
          <h2>Practice Task Tracker</h2>
          <p>
            Task data lives in the parent <code>App</code> component. Each
            <code>TaskItem</code> receives a function prop and asks the parent to
            update the task.
          </p>
        </div>

        <ProgressSummary tasks={practiceTasks} />

        <ul className="task-list">
          {practiceTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={handleToggleTask}
            />
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
