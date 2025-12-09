import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './startobjectiveexam.css';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

interface Exam {
  type: string;
  subject: string;
  studentClass: string;
  department: string;
  totalMarks: number | string;
  totalTime: number | string;
  quizNumber: string;
  questions: Question[];
}

function StartObjectiveExam() {
  const navigate = useNavigate();
  const location = useLocation();
  const examState = location.state as Exam | undefined;

  const [examData, setExamData] = useState<Exam | null>(examState || null);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [rollNo, setRollNo] = useState('');
  const [rollLocked, setRollLocked] = useState(false);

  // Load exam if page refreshed
  useEffect(() => {
    if (!examState) {
      const uploadedExams: Exam[] = JSON.parse(localStorage.getItem('uploadedExams') || '[]');
      const fallback = uploadedExams.find((ex) => ex.type === 'objective');
      if (fallback) setExamData(fallback);
      else navigate('/studentdashboard');
    }
  }, [examState, navigate]);

  // Tab switch restrictions
  useEffect(() => {
    const handleViolation = () => {
      setTabWarnings(prev => {
        const count = prev + 1;
        if (count === 1) alert('⚠️ Warning: Do not switch tabs or minimize.');
        else if (count === 2) alert('⚠️ Final warning! Another tab switch ends your exam.');
        else if (count >= 3) {
          alert('❌ Exam ended due to multiple tab switches.');
          autoSubmitExam(true);
        }
        return count;
      });
    };

    const visibilityHandler = () => { if (document.hidden) handleViolation(); };
    const blurHandler = () => handleViolation();

    document.addEventListener('visibilitychange', visibilityHandler);
    window.addEventListener('blur', blurHandler);
    return () => {
      document.removeEventListener('visibilitychange', visibilityHandler);
      window.removeEventListener('blur', blurHandler);
    };
  }, [examData]);

  const selectAnswer = (qIndex: number, option: string) => {
    const updated = [...selectedAnswers];
    updated[qIndex] = option;
    setSelectedAnswers(updated);
  };

  const autoSubmitExam = (disqualified = false) => {
    if (!examData) return navigate('/studentdashboard');
    let totalScore = 0;
    const perMark = Number(examData.totalMarks) / examData.questions.length;
    examData.questions.forEach((q, i) => {
      const correctIndex = q.correctAnswer.toUpperCase().charCodeAt(0) - 65;
      const correctOption = q.options[correctIndex];
      if (selectedAnswers[i] === correctOption) totalScore += perMark;
    });
    totalScore = Number(totalScore.toFixed(2));
    setScore(totalScore);
    setSubmitted(true);

    const attempted = JSON.parse(localStorage.getItem('attemptedExams') || '{}');
    const key = `${examData.type}_${examData.subject}_${examData.studentClass}_${examData.department}_${examData.quizNumber}_${rollNo}`;
    attempted[key] = { attempted: true, score: totalScore, disqualified, rollNo };
    localStorage.setItem('attemptedExams', JSON.stringify(attempted));

    setTimeout(() => navigate('/studentdashboard'), 2500);
  };

  const handleSubmit = () => {
    if (!examData) return;
    if (!rollNo.trim()) return alert('⚠️ Enter your Roll Number before submitting.');
    const allAnswered = examData.questions.every((_, i) => Boolean(selectedAnswers[i]));
    if (!allAnswered) return alert('⚠️ Answer all questions before submitting.');
    autoSubmitExam(false);
  };

  if (!examData) {
    return (
      <div className="objexam-container">
        <h2>No exam data available.</h2>
        <button className="obj-backbtn" onClick={() => navigate('/studentdashboard')}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="objexam-container">
      {/* Navbar */}
      <nav className="objexam-navbar">
        <button className="obj-nav-back" onClick={() => navigate('/examinstructions')}>⟵</button>
        <h2>Objective Exam</h2>
      </nav>

      {/* Exam Info */}
      <div className="objexam-info">
        <h3>{examData.subject} — {examData.studentClass} — {examData.department}</h3>
        <p><strong>Quiz No:</strong> {examData.quizNumber}</p>
        <p><strong>Total Marks:</strong> {examData.totalMarks}</p>
        <p><strong>Duration:</strong> {examData.totalTime} mins</p>
        <p className="obj-warning-text">Tab Warnings: {tabWarnings} / 3</p>

        {!rollLocked ? (
          <div className="obj-roll-input">
            <input
              type="text"
              placeholder="Enter Roll Number..."
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
            />
            <button
              className="obj-lock-roll"
              onClick={() => {
                if (!rollNo.trim()) return alert('Enter valid Roll Number');
                setRollLocked(true);
              }}
            >
              Start Exam
            </button>
          </div>
        ) : (
          <p className="obj-roll-locked">🧾 Roll No: <strong>{rollNo}</strong></p>
        )}
      </div>

      {/* Questions */}
      {rollLocked && !submitted && (
        <form className="objexam-form" onSubmit={(e) => e.preventDefault()}>
          {examData.questions.map((q, i) => (
            <div key={i} className="obj-question-card">
              <h4>Q{i + 1}. {q.question}</h4>
              <div className="obj-options">
                {q.options.map((opt, j) => (
                  <label key={j} className={`obj-option-label ${selectedAnswers[i] === opt ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name={`q-${i}`}
                      value={opt}
                      checked={selectedAnswers[i] === opt}
                      onChange={() => selectAnswer(i, opt)}
                    />
                    <span>{String.fromCharCode(65 + j)}. {opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button type="button" className="obj-submit-btn" onClick={handleSubmit}>Submit Exam</button>
        </form>
      )}

      {submitted && (
        <div className="obj-result-section">
          <h2>🎉 Exam Submitted!</h2>
          <p>Your Score: <strong>{score}</strong> / {examData.totalMarks}</p>
          {tabWarnings >= 3 && <p className="obj-disqualified">❌ Disqualified due to tab switching.</p>}
          <button className="obj-finish-btn" onClick={() => navigate('/studentdashboard')}>Finish</button>
        </div>
      )}
    </div>
  );
}

export default StartObjectiveExam;
