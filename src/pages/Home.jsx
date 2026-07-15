import Header from '../components/Header'
import Footer from '../components/Footer'
import useCourses from '../hooks/useCourses'
import useNews from '../hooks/useNews'
import useBranches from '../hooks/useBranches'
import useGallery from '../hooks/useGallery'
import useStudents from '../hooks/useStudents'
import AdmissionSection from '../components/AdmissionSection'
import { asset } from '../utils/asset'

function CoursesSection() {
  const { courses, loading, error } = useCourses()
  if (loading) return <p>Loading courses...</p>
  if (error) return <p>Error loading courses: {error}</p>
  return (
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
  )
}

function NewsSection() {
  const { news, loading, error } = useNews()
  if (loading) return <p>Loading news...</p>
  if (error) return <p>Error loading news: {error}</p>
  return (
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
  )
}

function BranchesSection() {
  const { branches, loading, error } = useBranches()
  if (loading) return <p>Loading branches...</p>
  if (error) return <p>Error loading branches: {error}</p>
  return (
    <section className="branche-items">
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
    </section>
  )
}

function GallerySection() {
  const { gallery, loading, error } = useGallery()
  if (loading) return <p>Loading gallery...</p>
  if (error) return <p>Error loading gallery: {error}</p>
  if (!gallery) return null
  return (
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
  )
}

function StudentsSection() {
  const { students, loading, error } = useStudents()
  if (loading) return <p>Loading students...</p>
  if (error) return <p className="error-message">Failed to load student data: {error}</p>
  return (
    <div id="student-container">
      <div className="students-grid">
        {students.map((student, index) => (
          <div key={student.id} className="student-card">
            <div className="student-number">{index + 1}</div>
            <div className="student-image">
              <img src={asset(student.image)} alt={student.name} loading="lazy" />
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
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <h1>Home Page</h1>
        <h1>Courses</h1>
        <CoursesSection />
        <h1>News</h1>
        <NewsSection />
        <h1>Branches</h1>
        <BranchesSection />
        <h1>Gallery</h1>
        <GallerySection />
        <h1>Students</h1>
        <section className="student-itmes">
          <StudentsSection />
        </section>
        <h1>Addmission</h1>
        <section className="addmission-html">
          <AdmissionSection />
        </section>
      </main>
      <Footer />
    </>
  )
}
