import { useState } from 'react'
import { products } from './data/products'
import './App.css'

function App() {
  // let, const, variables
  const learnerName = 'React Learner'
  const goal = 'Build a strong JavaScript foundation before learning React.'

  // useState: React remembers this value and updates the UI when it changes.
  const [showAffordableOnly, setShowAffordableOnly] = useState(false)
  const [message, setMessage] = useState('Click the button to practice async/await.')

  // arrays + objects
  const checklist = [
    'Understand let, const, and variables',
    'Understand functions',
    'Understand arrow functions',
    'Understand arrays',
    'Practice .map()',
    'Practice .filter()',
    'Understand objects',
    'Understand destructuring',
    'Understand import/export',
    'Understand async/await basics',
  ]

  // function
  function formatPrice(price) {
    return `$${price}`
  }

  // arrow function + filter
  const visibleProducts = showAffordableOnly
    ? products.filter((product) => product.price < 100)
    : products

  // async/await basics
  async function handleAsyncPractice() {
    setMessage('Loading...')

    await new Promise((resolve) => {
      setTimeout(resolve, 700)
    })

    setMessage('Done! async/await lets you wait for slower work like API requests.')
  }

  return (
    <main className="app">
      <section className="hero-card">
        <p className="eyebrow">Branch 01</p>
        <h1>JavaScript Basics for React</h1>
        <p className="intro">
          Hi {learnerName}. {goal}
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Checklist</h2>
          <ul className="checklist">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Product Practice</h2>
          <p>
            This section practices import/export, arrays, objects, .map(), .filter(),
            destructuring, functions, and conditional rendering.
          </p>

          <button
            type="button"
            className="button"
            onClick={() => setShowAffordableOnly(!showAffordableOnly)}
          >
            {showAffordableOnly ? 'Show all products' : 'Show products under $100'}
          </button>

          <div className="products">
            {visibleProducts.map(({ id, name, category, price, inStock }) => (
              <article className="product" key={id}>
                <div>
                  <h3>{name}</h3>
                  <p>{category}</p>
                </div>
                <div className="product-meta">
                  <strong>{formatPrice(price)}</strong>
                  <span>{inStock ? 'In stock' : 'Out of stock'}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="card async-card">
        <h2>Async/Await Practice</h2>
        <p>{message}</p>
        <button type="button" className="button secondary" onClick={handleAsyncPractice}>
          Run async example
        </button>
      </section>
    </main>
  )
}

export default App
