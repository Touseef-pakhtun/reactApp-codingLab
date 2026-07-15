import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { asset } from '../utils/asset'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header>
      <nav>
        <div className="email">
          <a href="email"><i className="fas fa-envelope"></i> skpahtan@gemail.com</a>
          <a href="phone"><i className="fas fa-phone"></i> +92 300 1234567</a>
        </div>
        <div className="search">
          <label htmlFor="search">Search</label>
          <input type="search" name="search" id="search" placeholder="search....." />
        </div>
        <div className="list">
          <ul>
            <li><a href="facebook"><i className="fab fa-facebook"></i></a></li>
            <li><a href="github"><i className="fab fa-github"></i></a></li>
            <li><a href="instagram"><i className="fab fa-instagram"></i></a></li>
          </ul>
        </div>
      </nav>
      
      <section className="top">
        <section className="welcome">
          <img src={asset('images/lab_logo/logo.png')} alt="" />
          <h1>Welcome to Theefy Coder Lab</h1>
        </section>
        <section className="manu">
          <div 
            className="menu-toggle" 
            id="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
          <ul className={`menu-list ${menuOpen ? 'active' : ''}`}>
            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-home"></i> Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-info-circle"></i> About
              </NavLink>
            </li>
            <li>
              <NavLink to="/class" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-chalkboard-teacher"></i> Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/branches" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-building"></i> Branches
              </NavLink>
            </li>
            <li>
              <NavLink to="/news" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-newspaper"></i> News
              </NavLink>
            </li>
            <li>
              <NavLink to="/addmission" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-user-plus"></i> Addmission
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-images"></i> Gallery
              </NavLink>
            </li>
            <li>
              <NavLink to="/student" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-user-graduate"></i> Student
              </NavLink>
            </li>
          </ul>
        </section>
      </section>
    </header>
  )
}
