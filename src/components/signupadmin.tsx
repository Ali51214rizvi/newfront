import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./signupadmin.css";

function SignUpAdmin() {
  const [adminid, setAdminid] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!adminid || !username || !email || !password) {
      alert("All fields are required!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // Use email as key for storage
    const existingData = localStorage.getItem(`admin_${email}`);
    if (existingData) {
      alert("An account with this email already exists!");
      return;
    }

    const adminData = { adminid, username, email, password };
    localStorage.setItem(`admin_${email}`, JSON.stringify(adminData));

    alert("Admin signup successful!");
    navigate("/adminlogin");
  };

  return (
    <div className="adminsignup-wrapper">
      <nav className="adminsignup-navbar">
        <div className="adminsignup-navbar-back">
          <Link to="/signup"><button>⟵</button></Link>
        </div>
        <h2>Admin Portal</h2>
      </nav>

      <div className="adminsignup-section">
        <div className="adminsignup-box">
          <h1>Sign Up</h1>
          <form className="adminsignup-form" onSubmit={handleSignup}>
            <h2>
              Admin ID:
              <input
                type="text"
                value={adminid}
                onChange={(e) => setAdminid(e.target.value)}
                required
              />
            </h2>

            <h2>
              Username:
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </h2>

            <h2>
              Email:
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </h2>

            <h2>
              Password:
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </h2>

            <button type="submit">Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUpAdmin;
