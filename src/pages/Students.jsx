import Header from '../components/Header'
import Footer from '../components/Footer'
import useStudents from '../hooks/useStudents'
import { asset } from '../utils/asset'

export default function Students() {
  const { students, loading, error } = useStudents()

  if (loading) return (
    <>
      <Header />
      <main className="students">
        <section className="content">
          <h2>Student Area</h2>
          <p>Loading students...</p>
        </section>
      </main>
      <Footer />
    </>
  )

  if (error) return (
    <>
      <Header />
      <main className="students">
        <section className="content">
          <h2>Student Area</h2>
          <p className="error-message">Failed to load student data: {error}</p>
        </section>
      </main>
      <Footer />
    </>
  )

  return (
    <>
      <Header />
      <main className="students">
        <section className="content">
          <h2>Student Area</h2>
          <p>Student resources and information.</p>
          <div className="students-grid">
            {students.map((student, index) => (
              <div key={student.id} className="student-card">
                <div className="student-number">{index + 1}</div>
                <div className="student-image">
                  <img src={asset(student.image.replace(/^\.\//, ''))} alt={student.name} loading="lazy" />
                </div>
                <div className="student-info">
                  <h3 className="student-name">{student.name}</h3>
                  <p className="student-father"><strong>Father:</strong> {student['father-name']}</p>
                  <p className="student-age"><strong>Age:</strong> {student.age}</p>
                  <p className="student-roll"><strong>Roll:</strong> {student.roll}</p>
                  <p className="student-program"><strong>Program:</strong> {student.program}</p>
                  <p className="student-email">
                    <a href={`mailto:${student.email}`}>
                      <i className="fas fa-envelope"></i> {student.email}
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
