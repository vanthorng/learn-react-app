import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Button from '../components/ui/Button'

function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found">
        This fallback page is useful in real routed apps when a visitor opens a route that does not exist.
      </PageHeader>
      <Button as={Link} to="/">Back home</Button>
    </>
  )
}

export default NotFound
