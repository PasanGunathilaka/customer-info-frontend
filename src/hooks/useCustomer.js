import { useState, useEffect } from 'react'
import { fetchUser } from '../api/users'

export function useCustomer(id) {
  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchUser(id)
      .then(data => {
        if (!cancelled) {
          setCustomer(data)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [id, retryCount])

  return {
    customer,
    loading,
    error,
    retry: () => setRetryCount(n => n + 1),
  }
}
