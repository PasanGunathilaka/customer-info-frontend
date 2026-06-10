import { useEffect, useMemo, useReducer, useState } from 'react'
import { fetchUsers } from '../api/users'

const init = { customers: [], loading: true, error: null }

function reducer(state, action) {
  switch (action.type) {
    case 'loading': return { ...state, loading: true, error: null }
    case 'success': return { customers: action.payload, loading: false, error: null }
    case 'error': return { ...state, loading: false, error: action.payload }
    default: return state
  }
}

export function useCustomers() {
  const [state, dispatch] = useReducer(reducer, init)
  const [query, setQuery] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    dispatch({ type: 'loading' })
    fetchUsers()
      .then(data => { if (!cancelled) dispatch({ type: 'success', payload: data }) })
      .catch(err => { if (!cancelled) dispatch({ type: 'error', payload: err.message }) })
    return () => { cancelled = true }
  }, [retryCount])

  const filtered = useMemo(() => {
    if (!query) return state.customers
    const lower = query.toLowerCase()
    return state.customers.filter(c => {
      const name = `${c.firstName} ${c.lastName}`.toLowerCase()
      return name.includes(lower) || (c.email || '').toLowerCase().includes(lower)
    })
  }, [state.customers, query])

  return {
    customers: filtered,
    loading: state.loading,
    error: state.error,
    query,
    setQuery,
    retry: () => setRetryCount(n => n + 1),
  }
}
