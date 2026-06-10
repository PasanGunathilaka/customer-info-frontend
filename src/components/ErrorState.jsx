export default function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <p>{message || 'Something went wrong.'}</p>
      <button className="btn-retry" onClick={onRetry}>Retry</button>
    </div>
  )
}
