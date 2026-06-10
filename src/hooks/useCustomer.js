import { useEffect, useReducer, useState } from 'react'
import { fetchUser } from '../api/users'

const init = { customer: null, loading: true, error: null }

function reducer(state, action) {
  switch (action.type) {
    case 'loading': return { ...state, loading: true, error: null }
    case 'success': return { customer: action.payload, loading: false, error: null }
    case 'error': return { ...state, loading: false, error: action.payload }
    default: return state
  }
}

export function useCustomer(id) {
  const [state, dispatch] = useReducer(reducer, init)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    dispatch({ type: 'loading' })
    fetchUser(id)
      .then(data => { if (!cancelled) dispatch({ type: 'success', payload: data }) })
      .catch(err => { if (!cancelled) dispatch({ type: 'error', payload: err.message }) })
    return () => { cancelled = true }
  }, [id, retryCount])

  return {
    customer: state.customer,
    loading: state.loading,
    error: state.error,
    retry: () => setRetryCount(n => n + 1),
  }
}
