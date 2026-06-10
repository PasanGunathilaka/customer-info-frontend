import { useNavigate } from 'react-router-dom'
import { useCustomers } from '../hooks/useCustomers'
import SkeletonCard from '../components/SkeletonCard'
import ErrorState from '../components/ErrorState'

export default function CustomerList() {
  const { customers, loading, error, query, setQuery, retry } = useCustomers()
  const navigate = useNavigate()

  return (
    <main className="page">
      <h1>Customers</h1>
      <div className="search-bar">
        <input
          className="search-input"
          type="search"
          placeholder="Search by name or email…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th></th><th>Name</th><th>Email</th><th>Phone</th><th>Company</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="skeleton-row">
                  <td><SkeletonCard width="32px" height="32px" /></td>
                  <td><SkeletonCard width="140px" height="16px" /></td>
                  <td><SkeletonCard width="180px" height="16px" /></td>
                  <td><SkeletonCard width="120px" height="16px" /></td>
                  <td><SkeletonCard width="120px" height="16px" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan="5">No customers found.</td>
                </tr>
              ) : (
                customers.map(c => (
                  <tr key={c.id} onClick={() => navigate(`/customers/${c.id}`)}>
                    <td><img className="avatar" src={c.image} alt={`${c.firstName} ${c.lastName}`} /></td>
                    <td>{c.firstName} {c.lastName}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{c.company?.name || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
