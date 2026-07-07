import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Products from './pages/Products'
import Todos from './pages/Todos'
import Users from './pages/Users'
import Weather from './pages/Weather'
import Deploy from './pages/Deploy'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'todos', element: <Todos /> },
      { path: 'products', element: <Products /> },
      { path: 'weather', element: <Weather /> },
      { path: 'movies', element: <Movies /> },
      { path: 'users', element: <Users /> },
      { path: 'deploy', element: <Deploy /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
