import { useState, useEffect } from 'react'

export default function useStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'backend/student.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch students')
        return res.json()
      })
      .then(data => {
        setStudents(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { students, loading, error }
}
