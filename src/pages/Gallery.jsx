import Header from '../components/Header'
import Footer from '../components/Footer'
import useGallery from '../hooks/useGallery'
import { asset } from '../utils/asset'

export default function Gallery() {
  const { gallery, loading, error } = useGallery()

  if (loading) return (
    <>
      <Header />
      <main>
        <h1>Gallery</h1>
        <p>Loading gallery...</p>
      </main>
      <Footer />
    </>
  )

  if (error) return (
    <>
      <Header />
      <main>
        <h1>Gallery</h1>
        <p>Error loading gallery: {error}</p>
      </main>
      <Footer />
    </>
  )

  if (!gallery) return null

  return (
    <>
      <Header />
      <main>
        <div className="imagesGallery">
          {Object.keys(gallery).map(key => (
            <section key={key} className={`gallery-section gallery-section${key}`}>
              <h3>{key.charAt(0).toUpperCase() + key.slice(1)} Gallery</h3>
              <div className={`gallery-grid gallery-grid${key}`}>
                {gallery[key].map((item, idx) => (
                  <img key={idx} src={asset(item.img)} alt={item.alt || key} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
