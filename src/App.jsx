import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ActionStateDemo from './pages/practice/ActionStateDemo'
import CallbackDemo from './pages/practice/CallbackDemo'
import ContextDemo from './pages/practice/ContextDemo'
import DebugValueDemo from './pages/practice/DebugValueDemo'
import DeferredValueDemo from './pages/practice/DeferredValueDemo'
import EffectDemo from './pages/practice/EffectDemo'
import EffectEventDemo from './pages/practice/EffectEventDemo'
import IdDemo from './pages/practice/IdDemo'
import ImperativeHandleDemo from './pages/practice/ImperativeHandleDemo'
import InsertionEffectDemo from './pages/practice/InsertionEffectDemo'
import LayoutEffectDemo from './pages/practice/LayoutEffectDemo'
import MemoDemo from './pages/practice/MemoDemo'
import OptimisticDemo from './pages/practice/OptimisticDemo'
import ReducerDemo from './pages/practice/ReducerDemo'
import RefDemo from './pages/practice/RefDemo'
import StateDemo from './pages/practice/StateDemo'
import SyncExternalStoreDemo from './pages/practice/SyncExternalStoreDemo'
import TransitionDemo from './pages/practice/TransitionDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <ActionStateDemo />

      <div className="ticks"></div>

      <CallbackDemo />

      <div className="ticks"></div>

      <ContextDemo />

      <div className="ticks"></div>

      <DebugValueDemo />

      <div className="ticks"></div>

      <DeferredValueDemo />

      <div className="ticks"></div>

      <EffectDemo />

      <div className="ticks"></div>

      <EffectEventDemo />

      <div className="ticks"></div>

      <IdDemo />

      <div className="ticks"></div>

      <ImperativeHandleDemo />

      <div className="ticks"></div>

      <InsertionEffectDemo />

      <div className="ticks"></div>

      <LayoutEffectDemo />

      <div className="ticks"></div>

      <MemoDemo />

      <div className="ticks"></div>

      <OptimisticDemo />

      <div className="ticks"></div>

      <ReducerDemo />

      <div className="ticks"></div>

      <RefDemo />

      <div className="ticks"></div>

      <StateDemo />

      <div className="ticks"></div>

      <SyncExternalStoreDemo />

      <div className="ticks"></div>

      <TransitionDemo />

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
