import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'
import { useUsers } from '../hooks/useUsers'

function Users() {
  const { users, loading, error } = useUsers()

  return (
    <>
      <PageHeader eyebrow="API Fetching" title="Users API">
        This page uses useEffect, loading state, error state, and fetched data.
      </PageHeader>

      {loading && <Card title="Loading">Loading users...</Card>}
      {error && <Card title="Error"><p>{error}</p></Card>}

      <div className="project-grid">
        {users.map((user) => (
          <Card title={user.name} key={user.id}>
            <p>{user.email}</p>
            <p>{user.company.name}</p>
          </Card>
        ))}
      </div>
    </>
  )
}

export default Users
