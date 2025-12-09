import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './studentdashboard.css';

function StudentDashboard() {
  const [subject, setSubject] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [department, setDepartment] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !studentClass || !department) {
      alert('⚠️ Please select all fields before proceeding.');
      return;
    }
    navigate('/examinstructions', { state: { subject, studentClass, department } });
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('attemptedExams');
    navigate('/studentlogin');
  };

  const handleCheckMarks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !studentClass || !department) {
      alert('⚠️ Please select all fields before checking marks.');
      return;
    }
    navigate('/checkmarks', { state: { subject, studentClass, department } });
  };

  return (
    <div className="studentdash-wrapper">

      {/* Navbar */}
      <nav className="studentdash-navbar">
        <div className="studentdash-navbar-left">
          <button className="studentdash-back-btn" onClick={() => navigate('/studentlogin')}>⟵</button>
          <h2 className="studentdash-title">Student Dashboard</h2>
        </div>
        <button className="studentdash-logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* Dashboard Form */}
      <div className="studentdash-container">
        <form className="studentdash-form" onSubmit={handleSubmit}>
          <label>
            Select Subject:
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="">-- Choose Subject --</option>
              <option value="Math">Math</option>
              <option value="Physics">Physics</option>
              <option value="Computer Science">Computer Science</option>
            </select>
          </label>

          <label>
            Select Class:
            <select value={studentClass} onChange={(e) => setStudentClass(e.target.value)}>
              <option value="">-- Choose Class --</option>
              <option value="10th">10th</option>
              <option value="11th">11th</option>
              <option value="12th">12th</option>
            </select>
          </label>

          <label>
            Select Department:
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">-- Choose Department --</option>
              <option value="Science">Science</option>
              <option value="Arts">Arts</option>
              <option value="Commerce">Commerce</option>
            </select>
          </label>

          <div className="studentdash-buttons">
            <button type="submit" className="studentdash-proceed-btn">Proceed to Exam</button>
            <button className="studentdash-check-btn" onClick={handleCheckMarks}>Check Marks</button>
          </div>
        </form>
      </div>

    </div>
  );
}

export default StudentDashboard;
