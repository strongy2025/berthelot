import { useState } from "react";
import instagram from "./assets/instagram.png";
import facebook from "./assets/facebook.png";
import "./App.css";
import About from "./about";
import Contact from "./contact";

function App() {
  const [page, setPage] = useState('home');

  const navigateTo = (pageName) => {
    setPage(pageName);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">Berthelot's Portfolio</div>
        <div className="nav-links">
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
            className={page === 'home' ? 'active' : ''}
          >
            Home
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); navigateTo('about'); }}
            className={page === 'about' ? 'active' : ''}
          >
            About Me
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); navigateTo('contact'); }}
            className={page === 'contact' ? 'active' : ''}
          >
            Contact
          </a>
        </div>
      </nav>

      <main className="main-content">
        {page === 'home' && (
          <section className="home-section">
            <div className="hero-content">
              <h1>Hello, I'm Berthelot</h1>
              <h2>Full Stack Software Developer</h2>
              <p>I create beautiful and functional websites with modern technologies</p>
              <div className="button-group">
                <button className="btn btn-primary" onClick={() => navigateTo('about')}>Learn More</button>
                <button className="btn btn-secondary" onClick={() => navigateTo('contact')}>Contact Me</button>
              </div>
            </div>
          </section>
        )}

        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <h3>Connect with Me</h3>
          <div className="social-links">
            <a href="https://www.instagram.com/berthelot6254/" target="_blank" rel="noopener noreferrer">
              <img src={instagram} alt="Instagram" />
              <span>Instagram</span>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61571227464101" target="_blank" rel="noopener noreferrer">
              <img src={facebook} alt="Facebook" />
              <span>Facebook</span>
            </a>
          </div>
          <p>&copy; 2026 Berthelot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;




