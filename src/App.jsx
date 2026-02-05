import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Packages from './pages/Packages'
import Booking from './pages/Booking'

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-content">
            <div className="logo">🌍 Uni Travel</div>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/booking">Book Now</Link></li>
            </ul>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/booking/:id?" element={<Booking />} />
        </Routes>

        <footer className="footer">
          <div className="footer-content">
            <h3>🌍 Uni Travel</h3>
            <p style={{opacity: 0.9, marginBottom: '1rem'}}>Your Gateway to Unforgettable Adventures</p>
            
            <div className="footer-links">
              <a href="#about">About Us</a>
              <a href="#destinations">Destinations</a>
              <a href="#contact">Contact</a>
              <a href="#terms">Terms & Conditions</a>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '1.5rem',
              borderRadius: '15px',
              margin: '2rem auto',
              maxWidth: '500px'
            }}>
              <h4 style={{marginBottom: '1rem', fontSize: '1.2rem'}}>📞 Contact Us</h4>
              <div style={{display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '1.05rem'}}>
                <a href="tel:+919960818944" style={{color: 'white', textDecoration: 'none', opacity: 0.9}}>
                  📱 +91 9960818944
                </a>
                <a href="mailto:Unmeshpawar7@gmail.com" style={{color: 'white', textDecoration: 'none', opacity: 0.9}}>
                  📧 Unmeshpawar7@gmail.com
                </a>
              </div>
            </div>

            <div className="developer-credit">
              <p style={{opacity: 0.8}}>Designed & Developed by</p>
              <div className="developer-name">UNMESH PAWAR</div>
              <p style={{opacity: 0.7, fontSize: '0.95rem', marginTop: '0.5rem'}}>Full Stack Developer</p>
              
              <div className="social-links">
                <a href="#github" title="GitHub">💻</a>
                <a href="#linkedin" title="LinkedIn">💼</a>
                <a href="#portfolio" title="Portfolio">🌐</a>
                <a href="#email" title="Email">📧</a>
              </div>
            </div>

            <p style={{marginTop: '2rem', opacity: 0.6, fontSize: '0.9rem'}}>
              © 2026 Uni Travel. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
