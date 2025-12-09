import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './signupstudent.css';

function SignUpStudent() {
  const [studentid, setStudentid] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!studentid || !username || !email || !password) {
    alert('All fields are required!');
    return;
  }

  try {const response = await fetch('http://localhost:3000/signupstudent', 
 {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ studentid: parseInt(studentid), username, email, password })
    });

    const text = await response.text();
    alert(text); // "Signup successful" or error
    if (text === 'Signup successful') navigate('/studentlogin');

  } catch (error) {
    console.error(error);
    alert('Error signing up. Try again.');
  }
};


  return (
    <div className="signupstudent-wrapper">
      {/* Navbar */}
      <nav className="signupstudent-navbar">
        <div className="signupstudent-navbar-back">
          <Link to="/signup"><button>⟵</button></Link>
        </div>
        <h2>Student Signup Portal</h2>
      </nav>

      {/* Main content */}
      <div className="signupstudent-section">
        <div className="signupstudent-box">
          <h1>Sign-Up</h1>
          <form className="signupstudent-form" onSubmit={handleSignup}>
            <h2>
              Student ID:
              <input
                type="text"
                value={studentid}
                onChange={(e) => setStudentid(e.target.value)}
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

export default SignUpStudent;
