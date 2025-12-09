import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="loginpage-wrapper">

      {/* Premium Borders */}
      <div className="loginpage-border top"></div>
      <div className="loginpage-border bottom">
        <p className="loginpage-footer-note">
          Secure AI-powered multi-level login system.
        </p>
      </div>
      <div className="loginpage-border left"></div>
      <div className="loginpage-border right"></div>

      {/* Navbar */}
      <nav className="loginpage-navbar">
        <div className="loginpage-navbar-left">
          <button
            className="loginpage-logback-btn"
            onClick={() => navigate("/")}
          >
            ⟵
          </button>
          <h2 className="loginpage-navbar-title">Login Portal</h2>
        </div>

        <div className="loginpage-navbar-right">
          <Link to="/" className="loginpage-nav-link">Home</Link>
          <button
            className="loginpage-nav-link"
            onClick={() => setShowContact(true)}
          >
            Contact
          </button>
        </div>
      </nav>

      {/* Main Login Selection Box */}
      <div className="loginpage-center">
        <div className="loginpage-card">

          <h1 className="loginpage-heading">Select Login Type</h1>
          <p className="loginpage-subtitle">Proceed to your secure dashboard</p>
          <div className="loginpage-divider"></div>

          <div className="loginpage-options">

            <div className="loginpage-option">
              <h2 className="loginpage-opt-title">Student Login</h2>
              <Link to="/studentlogin">
                <button className="loginpage-btn student">Login</button>
              </Link>
            </div>

            <div className="loginpage-option">
              <h2 className="loginpage-opt-title">Admin Login</h2>
              <Link to="/adminlogin">
                <button className="loginpage-btn admin">Login</button>
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContact && (
        <div
          className="loginpage-modal-overlay"
          onClick={() => setShowContact(false)}
        >
          <div
            className="loginpage-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="loginpage-close-btn"
              onClick={() => setShowContact(false)}
            >
              ✖
            </button>
            <h2>Contact Us</h2>
            <p><strong>Phone:</strong> 0300-1234567</p>
            <p><strong>Email:</strong> example@gmail.com</p>
          </div>
        </div>
      )}

    </div>
  );
}
