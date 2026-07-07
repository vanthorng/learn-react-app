import { NavLink, Outlet } from 'react-router-dom'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/todos', label: 'Todos' },
  { path: '/products', label: 'Products' },
  { path: '/weather', label: 'Weather' },
  { path: '/movies', label: 'Movies' },
  { path: '/users', label: 'Users API' },
  { path: '/deploy', label: 'Deploy' },
]

function Layout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div>
          <p className="eyebrow">Branch 11</p>
          <h2>Polish & Deploy</h2>
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
