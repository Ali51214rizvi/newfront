import { useNavigate } from 'react-router-dom';
import './addquestion.css';

function AddQuestion() {
  const navigate = useNavigate();

  return (
    <div className="aq-page">
      {/* Navbar */}
      <nav className="aq-navbar">
        <div className="aq-navbar-back">
          <button onClick={() => navigate(-1)}>⟵</button>
        </div>
        <h2>Exam Type</h2>
      </nav>

      {/* Main Content */}
      <div className="aq-container">
        <h1>Select Question Type</h1>
        <div className="aq-buttons">
          <div className="aq-card-btn" onClick={() => navigate('/objective')}>
            <i>🎯</i>
            <h3>Objective Type</h3>
            <p>Multiple-choice questions for automated scoring.</p>
          </div>
          <div className="aq-card-btn" onClick={() => navigate('/subjective')}>
            <i>📝</i>
            <h3>Subjective Type</h3>
            <p>Essay or descriptive questions for manual evaluation.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddQuestion;
