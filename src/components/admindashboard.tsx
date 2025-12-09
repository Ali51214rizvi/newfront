import { useNavigate } from 'react-router-dom';
import './admindashboard.css';
import { FaPlusCircle, FaChartLine, FaClipboardCheck, FaUserCheck } from 'react-icons/fa';

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admindash-wrapper">
      {/* Navbar */}
      <nav className="admindash-navbar">
        <button className="admindash-back-btn" onClick={() => navigate('/adminlogin')}>⟵</button>
        <h3>Admin Dashboard</h3>
      </nav>

      {/* Greeting */}
      <div className="admindash-greeting">.</div>

      {/* Dashboard Cards */}
      <div className="admindash-cards">
        <div className="admindash-card" onClick={() => navigate('/addquestion')}>
          <i><FaPlusCircle /></i>
          <h4>Add Question</h4>
          <p>Create new exam questions easily.</p>
        </div>

        <div className="admindash-card" onClick={() => navigate('/viewresult')}>
          <i><FaChartLine /></i>
          <h4>View Student Score</h4>
          <p>Check results of students quickly.</p>
        </div>

        <div className="admindash-card" onClick={() => navigate('/checkexam')}>
          <i><FaClipboardCheck /></i>
          <h4>Check Exam</h4>
          <p>Monitor ongoing or completed exams.</p>
        </div>

        <div className="admindash-card" onClick={() => navigate('/studentattendence')}>
          <i><FaUserCheck /></i>
          <h4>Student Attendance</h4>
          <p>Track attendance for each student.</p>
        </div>
      </div>

      {/* Footer */}
      <div className="admindash-footer">Powered by AI Exam Detection System</div>
    </div>
  );
}

export default AdminDashboard;
