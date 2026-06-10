import { useState, useEffect, useMemo } from 'react'
import { fetchUsers } from '../api/users'

export function useCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchUsers()
      .then(data => {
        if (!cancelled) {
          setCustomers(data)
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
  }, [retryCount])

  const filtered = useMemo(() => {
    if (!query) return customers
    const lower = query.toLowerCase()
    return customers.filter(c => {
      const fullName = `${c.firstName} ${c.lastName}`.toLowerCase()
      const email = (c.email || '').toLowerCase()
      return fullName.includes(lower) || email.includes(lower)
    })
  }, [customers, query])

  return {
    customers: filtered,
    loading,
    error,
    query,
    setQuery,
    retry: () => setRetryCount(n => n + 1),
  }
}
