import { useState, useEffect } from 'react'

export default function useCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'backend/courses.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch courses')
        return res.json()
      })
      .then(data => {
        setCourses(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { courses, loading, error }
}
