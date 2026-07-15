import { useLocation } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import Branches from './pages/Branches'
import News from './pages/News'
import Gallery from './pages/Gallery'
import Students from './pages/Students'
import Admission from './pages/Admission'

function App() {
  const location = useLocation()

  const titles = {
    '/': 'Home - Theefy Coder Lab',
    '/about': 'About - Theefy Coder Lab',
    '/class': 'Class - Theefy Coder Lab',
    '/branches': 'Branches - Theefy Coder Lab',
    '/news': 'News - Theefy Coder Lab',
    '/gallery': 'Gallery - Theefy Coder Lab',
    '/student': 'Student - Theefy Coder Lab',
    '/addmission': 'Admission - Theefy Coder Lab'
  }

  document.title = titles[location.pathname] || 'Theefy Coder Lab'

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/class" element={<Courses />} />
      <Route path="/branches" element={<Branches />} />
      <Route path="/news" element={<News />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/student" element={<Students />} />
      <Route path="/addmission" element={<Admission />} />
    </Routes>
  )
}

export default App
