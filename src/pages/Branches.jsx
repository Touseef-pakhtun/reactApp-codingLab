import Header from '../components/Header'
import Footer from '../components/Footer'
import useBranches from '../hooks/useBranches'
import { asset } from '../utils/asset'

export default function Branches() {
  const { branches, loading, error } = useBranches()

  if (loading) return (
    <>
      <Header />
      <main>
        <h1>Branches</h1>
        <p>Loading branches...</p>
      </main>
      <Footer />
    </>
  )

  if (error) return (
    <>
      <Header />
      <main>
        <h1>Branches</h1>
        <p>Error loading branches: {error}</p>
      </main>
      <Footer />
    </>
  )

  return (
    <>
      <Header />
      <main className="branche-items">
        <section className="branches">
          {branches.map((branch, index) => (
            <section key={index} className={`branch branch${index + 1}`}>
              <h2>{branch.branchName}</h2>
              <div className="info">
                <span className="about-branch">
                  <span><b>Location:</b>{branch.location}</span>
                  <span><b>About:</b> {branch.about}</span>
                  <span><b>Facilities:</b> {branch.facilities}</span>
                  <span><b>Timings:</b> {branch.timing} PM</span>
                </span>
                <section className="image">
                  <img src={asset(branch.image)} alt="" />
                </section>
              </div>
            </section>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
