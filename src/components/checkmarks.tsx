import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './checkmarks.css';

interface GradedSubmission {
  subject: string;
  class: string;
  department: string;
  rollNo: string;
  marks: number[];
  totalMarks: number;
  gradedAt: string;
  answers: string[];
}

function CheckMarks() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subject, studentClass, department } = location.state || {};
  const [rollNo, setRollNo] = useState('');
  const [gradedData, setGradedData] = useState<GradedSubmission | null>(null);

  const handleSearch = () => {
    if (!rollNo.trim()) {
      alert('⚠️ Please enter your roll number.');
      return;
    }

    const key = `${subject}_${studentClass}_${department}_${rollNo}`;
    const grades = JSON.parse(localStorage.getItem('subjectiveGrades') || '{}');

    if (grades[key]) {
      setGradedData(grades[key]);
    } else {
      alert('❌ No marks found for this student.');
      setGradedData(null);
    }
  };

  return (
    <div className="checkmarks-page">
      <nav className="checkmarks-navbar">
        <button className="cmback-btn" onClick={() => navigate('/studentdashboard')}>⟵</button>
        <h2>Check Your Marks</h2>
      </nav>

      <div className="checkmarks-container">
        <h3>Check Marks for: {subject} — {studentClass} — {department}</h3>

        <div className="rollno-section">
          <label>Enter Roll No:</label>
          <input
            type="text"
            placeholder="Enter here..."
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />
          <button onClick={handleSearch}>View Marks</button>
        </div>

        {gradedData && (
          <div className="marks-result">
            <h4>Marks Details</h4>
            <p><strong>Roll No:</strong> {gradedData.rollNo}</p>
            <p><strong>Total Marks:</strong> {gradedData.totalMarks}</p>
            <p><strong>Checked At:</strong> {new Date(gradedData.gradedAt).toLocaleString()}</p>

            <div className="answers-section">
              {gradedData.answers.map((ans, i) => (
                <div key={i} className="answer-mark-block">
                  <p><strong>Q{i + 1}:</strong> {ans}</p>
                  <p><strong>Marks:</strong> {gradedData.marks[i]}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckMarks;
