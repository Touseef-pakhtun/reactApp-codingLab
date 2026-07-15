import { useState, useEffect } from 'react'

export default function useGallery() {
  const [gallery, setGallery] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'backend/gallery.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch gallery')
        return res.json()
      })
      .then(data => {
        setGallery(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { gallery, loading, error }
}
