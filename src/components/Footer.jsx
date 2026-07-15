import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="footerData">
        <div className="footer-section about">
          <h3>Theefy Coder Lab</h3>
          <p>Empowering learners with cutting-edge coding skills. Join us to master web development, programming, and innovative technologies.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><NavLink to="/"><i className="fas fa-home"></i> Home</NavLink></li>
            <li><NavLink to="/about"><i className="fas fa-info-circle"></i> About</NavLink></li>
            <li><NavLink to="/class"><i className="fas fa-chalkboard-teacher"></i> Classes</NavLink></li>
            <li><NavLink to="/branches"><i className="fas fa-building"></i> Branches</NavLink></li>
            <li><NavLink to="/news"><i className="fas fa-newspaper"></i> News</NavLink></li>
            <li><NavLink to="/addmission"><i className="fas fa-user-plus"></i> Admission</NavLink></li>
            <li><NavLink to="/gallery"><i className="fas fa-images"></i> Gallery</NavLink></li>
            <li><NavLink to="/student"><i className="fas fa-user-graduate"></i> Students</NavLink></li>
          </ul>
        </div>
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <ul>
            <li><a href="mailto:skpahtan@gemail.com"><i className="fas fa-envelope"></i> skpahtan@gemail.com</a></li>
            <li><a href="tel:+923001234567"><i className="fas fa-phone"></i> +92 300 1234567</a></li>
            <li><a href="#"><i className="fas fa-map-marker-alt"></i> Pakistan</a></li>
          </ul>
        </div>
        <div className="footer-section newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get the latest updates and news.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" />
            <button type="submit"><i className="fas fa-paper-plane"></i></button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Theefy Coder Lab. All rights reserved.</p>
      </div>
    </footer>
  )
}
