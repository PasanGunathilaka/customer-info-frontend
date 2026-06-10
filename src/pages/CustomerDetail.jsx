import { useParams, Link } from 'react-router-dom'
import { useCustomer } from '../hooks/useCustomer'
import SkeletonCard from '../components/SkeletonCard'
import ErrorState from '../components/ErrorState'

const field = (label, value) => (
  <div className="detail-field">
    <label>{label}</label>
    <p>{value || '—'}</p>
  </div>
)

export default function CustomerDetail() {
  const { id } = useParams()
  const { customer: c, loading, error, retry } = useCustomer(id)

  if (loading) {
    return (
      <main className="page">
        <Link to="/customers" className="detail-back">← Back to Customers</Link>
        <SkeletonCard height="80px" />
      </main>
    )
  }

  if (error) {
    return (
      <main className="page">
        <Link to="/customers" className="detail-back">← Back to Customers</Link>
        <ErrorState message={error} onRetry={retry} />
      </main>
    )
  }

  return (
    <main className="page">
      <Link to="/customers" className="detail-back">← Back to Customers</Link>
      <div className="detail-header">
        <img className="detail-avatar" src={c.image} alt={`${c.firstName} ${c.lastName}`} />
        <div>
          <h1 className="detail-name">{c.firstName} {c.lastName}</h1>
          <div className="detail-username">@{c.username}</div>
        </div>
      </div>
      <div className="detail-grid">
        <div className="detail-section-title">Contact</div>
        {field('Email', c.email)}
        {field('Phone', c.phone)}
        {field('Username', c.username)}
        <div className="detail-section-title">Personal</div>
        {field('Birth Date', c.birthDate)}
        {field('Age', c.age)}
        <div className="detail-section-title">Address</div>
        {field('Street', c.address?.address)}
        {field('City', c.address?.city)}
        {field('State', c.address?.state)}
        {field('Postal Code', c.address?.postalCode)}
        <div className="detail-section-title">Company</div>
        {field('Company', c.company?.name)}
        {field('Department', c.company?.department)}
      </div>
    </main>
  )
}
