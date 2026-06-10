import { useCustomers } from '../hooks/useCustomers'
import SkeletonCard from '../components/SkeletonCard'
import ErrorState from '../components/ErrorState'

export default function Dashboard() {
  const { customers, loading, error, retry } = useCustomers()

  if (loading) {
    return (
      <main className="page">
        <h1>Dashboard</h1>
        <div className="cards">
          <SkeletonCard height="100px" />
          <SkeletonCard height="100px" />
          <SkeletonCard height="100px" />
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="page">
        <h1>Dashboard</h1>
        <ErrorState message={error} onRetry={retry} />
      </main>
    )
  }

  const total = customers.length
  const avgAge = customers.length
    ? (customers.reduce((sum, c) => sum + (c.age || 0), 0) / customers.length).toFixed(1)
    : '—'
  const uniqueCompanies = new Set(customers.map(c => c.company?.name).filter(Boolean)).size

  return (
    <main className="page">
      <h1>Dashboard</h1>
      <div className="cards">
        <div className="card">
          <div className="card__label">Total Customers</div>
          <div className="card__value">{total}</div>
        </div>
        <div className="card">
          <div className="card__label">Average Age</div>
          <div className="card__value">{avgAge}</div>
        </div>
        <div className="card">
          <div className="card__label">Companies</div>
          <div className="card__value">{uniqueCompanies}</div>
        </div>
      </div>
    </main>
  )
}
