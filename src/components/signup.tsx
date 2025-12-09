import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './signup.css';

function Signup() {
  const navigate = useNavigate();
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="signup-page-wrapper">

      {/* Premium Borders */}
      <div className="signup-border top"></div>
      <div className="signup-border bottom">
        <p className="signup-footer-note">
          Secure AI-powered multi-level signup system.
        </p>
      </div>
      <div className="signup-border left"></div>
      <div className="signup-border right"></div>

      {/* Navbar */}
      <nav className="signup-navbar">
        <div className="signup-navbar-left">
          <button className="signup-back-btn" onClick={() => navigate('/')}>⟵</button>
          <h2 className="signup-navbar-title">Signup Portal</h2>
        </div>
        <div className="signup-navbar-right">
          <Link to="/" className="signup-nav-link">Home</Link>
          <button className="signup-nav-link" onClick={() => setShowContact(true)}>Contact</button>
        </div>
      </nav>

      {/* Signup Box */}
      <div className="signup-container">
        <div className="signup-card">
          <h1>Create an Account</h1>
          <div className="signup-divider"></div>
          <div className="signup-options">
            <Link to="/signupstudent">
              <button className="signup-btn student">Sign Up as Student</button>
            </Link>
            <Link to="/signupadmin">
              <button className="signup-btn admin">Sign Up as Admin</button>
            </Link>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContact && (
        <div className="signup-modal-overlay" onClick={() => setShowContact(false)}>
          <div className="signup-modal" onClick={(e) => e.stopPropagation()}>
            <button className="signup-close-btn" onClick={() => setShowContact(false)}>✖</button>
            <h2>Contact Us</h2>
            <p><strong>Phone:</strong> 0300-1234567</p>
            <p><strong>Email:</strong> example@gmail.com</p>
          </div>
        </div>
      )}

    </div>
  );
}

export default Signup;
