import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import './examinstructions.css';
//import axios from 'axios';


function ExamInstructions() {
  const navigate = useNavigate();
  const location = useLocation();
  const examInfo = location.state; // { subject, studentClass, department }
  const [error, setError] = useState('');

const handleStartExam = () => {
  const allExams = JSON.parse(localStorage.getItem('uploadedExams') || '[]');
  const attemptedExams = JSON.parse(localStorage.getItem('attemptedExams') || '{}');

  const matchedExams = allExams.filter(
    (exam: any) =>
      exam.subject === examInfo.subject &&
      exam.studentClass === examInfo.studentClass &&
      exam.department === examInfo.department
  );

  let latestExam = null;

  if (matchedExams.length > 0) {
    latestExam = matchedExams[matchedExams.length - 1];
    const examKey = `${latestExam.type}_${latestExam.subject}_${latestExam.studentClass}_${latestExam.department}_${latestExam.quizNumber}`;

    if (attemptedExams[examKey]) {
      setError('You have already attempted this latest exam.');
      return;
    }

    attemptedExams[examKey] = true;
    localStorage.setItem('attemptedExams', JSON.stringify(attemptedExams));
  }

  // ✅ ALWAYS CALL BACKEND
fetch("http://127.0.0.1:5000/start-camera")  // GET method
  .then(response => response.json())
  .then(data => console.log("Backend response:", data))
  .catch(err => console.error("Backend not responding:", err));

  if (latestExam) {
    if (latestExam.type === 'objective') {
      navigate('/startobjectiveexam', { state: latestExam });
    } else if (latestExam.type === 'subjective') {
      navigate('/startsubjectiveexam', { state: latestExam });
    } else {
      setError('Unknown exam type uploaded.');
    }
  }
};
  return (
    <div className="examinst-page-wrapper">

      {/* Navbar */}
      <div className="examinst-navbar">
        <div className="examinst-navbar-back">
          <button onClick={() => navigate('/studentdashboard')}>⟵</button>
        </div>
        <h2>Exam Instructions</h2>
      </div>

      {/* Instructions Box */}
      <div className="examinst-container">
        <div className="examinst-box">
          <h1>Before You Begin</h1>
          <p>Please read all instructions carefully before starting your exam.</p>
          <ul>
            <li>Ensure a stable internet connection.</li>
            <li>Do not refresh or close the browser during the exam.</li>
            <li>Each question must be answered before proceeding.</li>
            <li>Once submitted, answers cannot be changed.</li>
            <li>No copy paste is allowed in exam</li>
            <li> Don't switch the Tabs.</li>
          </ul>

          <button className="examinst-btn" onClick={handleStartExam}>Start Exam</button>

          {error && <p className="examinst-error">{error}</p>}
        </div>
      </div>

    </div>
  );
}

export default ExamInstructions;
