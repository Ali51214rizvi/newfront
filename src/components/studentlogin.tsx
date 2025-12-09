import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './studentlogin.css';

function StudentLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  try {

    const response = await fetch('http://localhost:3000/studentlogin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    // Backend sends JSON like { message: 'Login successful', student: { ... } }
    const data = await response.json();

    if (data.message === 'Login successful') {
      alert('Login successful!');
      navigate('/studentdashboard');
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
    alert('Error logging in. Try again.');
  }
};


  // ✅ Forgot password mechanism
  const handleForgotPassword = async () => {
  const userEmail = prompt('Enter your registered email:');
  if (!userEmail) return;

  try {
    const response = await fetch('http://localhost:3000/check-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userEmail })
    });

    const data = await response.text();

    if (data === 'Email exists') {
      alert('Password reset link has been sent to your email (simulation).');
    } else {
      alert('Account not found with this email!');
    }
  } catch (error) {
    console.error(error);
    alert('Error checking email. Try again.');
  }
};

  return (
    <div className="studentlogin-wrapper">
      {/* Navbar */}
      <nav className="studentlogin-navbar">
        <div className="studentlogin-navbar-back">
          <Link to="/login"><button>⟵</button></Link>
        </div>
        <h2>Student Login Portal</h2>
      </nav>

      {/* Main content */}
      <div className="studentlogin-section">
        <div className="studentlogin-box">
          <form className="studentlogin-form" onSubmit={handleLogin}>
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

            <button type="submit">Login</button>
          </form>

          {/* Forgot password link */}
          <div className="forgot-password">
            <button type="button" onClick={handleForgotPassword}>
              Forgot Password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;
