import Header from '../components/Header'
import Footer from '../components/Footer'
import useCourses from '../hooks/useCourses'
import { asset } from '../utils/asset'

export default function Courses() {
  const { courses, loading, error } = useCourses()

  if (loading) return (
    <>
      <Header />
      <main>
        <h1>Courses</h1>
        <p>Loading courses...</p>
      </main>
      <Footer />
    </>
  )

  if (error) return (
    <>
      <Header />
      <main>
        <h1>Courses</h1>
        <p>Error loading courses: {error}</p>
      </main>
      <Footer />
    </>
  )

  return (
    <>
      <Header />
      <main>
        <section className="courses-item">
          <div className="classes">
            {courses.map(course => (
              <div key={course.id} className={`class class${course.id}`}>
                <h2 className="class-no">{course.classNo}</h2>
                <div className="image">
                  <img src={asset(course.image)} alt="" />
                </div>
                <div className="text">
                  <h3 className="course">{course.course}</h3>
                  <span className="instructor"><b>Instructor:</b> {course.instructor}</span>
                </div>
                <div className="text-continue">
                  <span className="short-note"><b>short note:</b>{course.shortNote}</span>
                  <span className="benefits"><b>Benefits:</b>{course.benefits}</span>
                  <span className="improvements"><b>Improvements:</b>{course.improvements}</span>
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
