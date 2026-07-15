import { useState, useEffect } from 'react'

export default function useBranches() {
  const [branches, setBranches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'backend/branches.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch branches')
        return res.json()
      })
      .then(data => {
        setBranches(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { branches, loading, error }
}
