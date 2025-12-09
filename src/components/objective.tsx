import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './objective.css';

interface MCQ {
  question: string;
  options: string[];
  correctAnswer: string;
}

function Objective() {
  const navigate = useNavigate();

  const [question, setQuestion] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [showReport, setShowReport] = useState(false);

  const [subject, setSubject] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [department, setDepartment] = useState('');
  const [totalMarks, setTotalMarks] = useState('');
  const [totalTime, setTotalTime] = useState('');
  const [quizNumber, setQuizNumber] = useState('');

  const handleAddQuestion = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!question || !optionA || !optionB || !optionC || !optionD || !correctAnswer) {
      alert('Please fill all fields before adding a question.');
      return;
    }
    const newMCQ: MCQ = {
      question,
      options: [optionA, optionB, optionC, optionD],
      correctAnswer: correctAnswer.toUpperCase(),
    };
    setQuestions(prev => [...prev, newMCQ]);
    setQuestion(''); setOptionA(''); setOptionB(''); setOptionC(''); setOptionD(''); setCorrectAnswer('');
  };

  const handleDone = () => {
    if (question || optionA || optionB || optionC || optionD || correctAnswer) handleAddQuestion();
    if (questions.length === 0) { alert('No questions added yet.'); return; }
    setShowReport(true);
  };

  const handleUpload = () => {
    if (!subject || !studentClass || !department || !totalMarks || !totalTime || !quizNumber) {
      alert('Please fill in all exam details before uploading.');
      return;
    }
    const newExam = {
      type: 'objective',
      subject,
      studentClass,
      department,
      totalMarks: Number(totalMarks),
      totalTime: Number(totalTime),
      quizNumber,
      questions,
    };
    const allExams = JSON.parse(localStorage.getItem('uploadedExams') || '[]');
    allExams.push(newExam);
    localStorage.setItem('uploadedExams', JSON.stringify(allExams));
    alert('✅ Exam uploaded successfully! It is now available to students.');
  };

  return (
    <div className="objexam-page">
      {/* Navbar */}
      <nav className="objexam-navbar">
        <div className="objexam-navbar-back">
          <button onClick={() => navigate(-1)}>⟵</button>
        </div>
        <h2>Create Objective Exam</h2>
      </nav>

      <div className="objexam-container">
        {!showReport ? (
          <form className="objexam-form" onSubmit={handleAddQuestion}>
            <div className="objexam-details">
              <label>
                Select Subject:
                <select value={subject} onChange={(e) => setSubject(e.target.value)} required>
                  <option value="">-- Choose Subject --</option>
                  <option value="Math">Math</option>
                  <option value="Physics">Physics</option>
                  <option value="Computer Science">Computer Science</option>
                </select>
              </label>

              <label>
                Select Class:
                <select value={studentClass} onChange={(e) => setStudentClass(e.target.value)} required>
                  <option value="">-- Choose Class --</option>
                  <option value="10th">10th</option>
                  <option value="11th">11th</option>
                  <option value="12th">12th</option>
                </select>
              </label>

              <label>
                Select Department:
                <select value={department} onChange={(e) => setDepartment(e.target.value)} required>
                  <option value="">-- Choose Department --</option>
                  <option value="Science">Science</option>
                  <option value="Arts">Arts</option>
                  <option value="Commerce">Commerce</option>
                </select>
              </label>

              <input
                type="text"
                placeholder="Quiz Number (e.g. 1, 2, MidTerm)"
                value={quizNumber}
                onChange={(e) => setQuizNumber(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Total Marks"
                value={totalMarks}
                onChange={(e) => setTotalMarks(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Total Time (mins)"
                value={totalTime}
                onChange={(e) => setTotalTime(e.target.value)}
                required
              />
            </div>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Enter your question"
              required
            />

            <input type="text" value={optionA} onChange={(e) => setOptionA(e.target.value)} placeholder="Option A" required />
            <input type="text" value={optionB} onChange={(e) => setOptionB(e.target.value)} placeholder="Option B" required />
            <input type="text" value={optionC} onChange={(e) => setOptionC(e.target.value)} placeholder="Option C" required />
            <input type="text" value={optionD} onChange={(e) => setOptionD(e.target.value)} placeholder="Option D" required />

            <input type="text" value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value.toUpperCase())} placeholder="Correct Option (A/B/C/D)" maxLength={1} required />

            <div className="objexam-btns">
              <button type="submit">Add Question</button>
              <button type="button" onClick={handleDone}>Done</button>
            </div>
          </form>
        ) : (
          <div className="objexam-report">
            <h2>Question Paper Report</h2>
            <ul>
              {questions.map((q, i) => (
                <li key={i}>
                  <strong>Q{i+1}:</strong> {q.question}
                  <ul>
                    <li>A: {q.options[0]}</li>
                    <li>B: {q.options[1]}</li>
                    <li>C: {q.options[2]}</li>
                    <li>D: {q.options[3]}</li>
                    <li><strong>Correct:</strong> {q.correctAnswer}</li>
                  </ul>
                </li>
              ))}
            </ul>
            <button className="upload-button" onClick={handleUpload}>Upload Exam</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Objective;
