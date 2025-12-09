import { useNavigate } from "react-router-dom";
import "./select.css";

export default function Select() {
  const navigate = useNavigate();

  return (
    <div className="frame-wrapper">

      {/* 4-Side Premium Borders */}
      <div className="border top"></div>

      <div className="border bottom">
        <p className="footer-note">
          This website provides an AI-powered online exam cheating detection system.
        </p>
      </div>

      <div className="border left"></div>
      <div className="border right"></div>

      {/* Main Content */}
      <div className="center-container">

        {/* Left Section */}
        <div className="left-section">
          <h1 className="main-heading">Welcome to protected environment</h1>
          <div className="front-image"></div>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <button
            className="action-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="action-btn"
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>
        </div>

      </div>
    </div>
  );
}
