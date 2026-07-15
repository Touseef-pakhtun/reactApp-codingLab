import Header from '../components/Header'
import Footer from '../components/Footer'
import useNews from '../hooks/useNews'

export default function News() {
  const { news, loading, error } = useNews()

  if (loading) return (
    <>
      <Header />
      <main>
        <h1>News</h1>
        <p>Loading news...</p>
      </main>
      <Footer />
    </>
  )

  if (error) return (
    <>
      <Header />
      <main>
        <h1>News</h1>
        <p>Error loading news: {error}</p>
      </main>
      <Footer />
    </>
  )

  return (
    <>
      <Header />
      <main>
        <section className="content">
          <h2>Latest News</h2>
          <p>Stay updated with the latest news from Theefy Coder Lab.</p>
          <section className="news">
            {news.map((item, index) => (
              <div key={index} className="news-item">
                <div className="news-number">{index + 1}</div>
                <h3>{item.title}</h3>
                <h4><i className="fas fa-calendar-alt"></i> {item.date}</h4>
                <p>{item.summary}</p>
              </div>
            ))}
          </section>
        </section>
      </main>
      <Footer />
    </>
  )
}
