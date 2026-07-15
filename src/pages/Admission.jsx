import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import useCourses from '../hooks/useCourses'

export default function Admission() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    picture: null,
    course: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const { courses, loading } = useCourses()

  useEffect(() => {
    if (!loading && courses.length > 0 && !formData.course) {
      setFormData(prev => ({ ...prev, course: courses[0].course }))
    }
  }, [courses, loading, formData.course])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      picture: null,
      course: courses[0]?.course || '',
      message: ''
    })
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <>
        <Header />
        <main>
          <section className="addmission-html">
            <div className="success-message">
              <div className="success-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h2>Application Submitted!</h2>
              <p>Thank you, <strong>{formData.name}</strong>!</p>
              <p>Your application for <strong>{formData.course}</strong> has been successfully submitted.</p>
              <p className="email-confirm">A confirmation email has been sent to <strong>{formData.email}</strong></p>
              <div className="success-details">
                <p><i className="fas fa-user-graduate"></i> Name: {formData.name}</p>
                <p><i className="fas fa-envelope"></i> Email: {formData.email}</p>
                <p><i className="fas fa-book"></i> Course: {formData.course}</p>
              </div>
              <button className="submit-another" onClick={resetForm}>Submit Another Application</button>
            </div>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main>
        <section className="addmission-html">
          <section id="admission-page">
            <h2>Admissions Open</h2>
            <p>Join Theefy_Coder_Lab and start your coding journey today!</p>

            <h3>Eligibility</h3>
            <p>Open to all learners with a passion for coding. Basic computer knowledge recommended.</p>

            <h3>Programs Offered</h3>
            <ul>
              <li>Frontend Foundations: HTML & CSS – Learn the basics of HTML and CSS to build your first web page.</li>
              <li>JavaScript Basics for Beginners – Learn the fundamentals of JavaScript programming.</li>
              <li>DOM Manipulation & Event Handling – Learn how to manipulate the DOM and handle events in JavaScript.</li>
              <li>Mastering Git & Version Control – Learn advanced Git commands and version control best practices.</li>
              <li>JavaScript Promises & Async Programming – Learn how to handle asynchronous operations in JavaScript.</li>
              <li>API Integration Project – Integrate third-party APIs into web applications.</li>
              <li>Responsive Web Design – Learn how to create websites that adapt to different screen sizes.</li>
              <li>UI/UX Essentials – Learn fundamental UI/UX design principles.</li>
              <li>Website Branding & Verification Badge – Learn how to brand your website and obtain verification badges.</li>
              <li>Portfolio Development Workshop – Learn how to build a professional portfolio.</li>
            </ul>

            <h3>Admission Process</h3>
            <ol>
              <li>Fill out the form below.</li>
              <li>Submit your details.</li>
              <li>Receive confirmation email.</li>
              <li>Begin your classes.</li>
            </ol>
            <div className="applyClass">
              <h3>Apply Now</h3>
              
              <form id="admission-form" onSubmit={handleSubmit}>
                <label>Name:</label><br />
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                /><br /><br />

                <label>Email:</label><br />
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                /><br /><br />

                <label>Upload Picture:</label><br />
                <input 
                  type="file" 
                  name="picture" 
                  accept="image/*" 
                  onChange={handleChange}
                  required 
                /><br /><br />

                <label>Select Course:</label><br />
                <select 
                  name="course" 
                  value={formData.course}
                  onChange={handleChange}
                >
                  {loading ? (
                    <option>Loading courses...</option>
                  ) : (
                    courses.map(course => (
                      <option key={course.id} value={course.course}>
                        {course.course}
                      </option>
                    ))
                  )}
                </select><br /><br />

                <label>Message:</label><br />
                <textarea 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                ></textarea><br /><br />

                <button type="submit" className="submit">Submit Application</button>
              </form>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </>
  )
}
