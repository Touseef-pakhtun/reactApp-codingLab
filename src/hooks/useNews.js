import { useState, useEffect } from 'react'

export default function useNews() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'backend/news.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch news')
        return res.json()
      })
      .then(data => {
        setNews(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { news, loading, error }
}
