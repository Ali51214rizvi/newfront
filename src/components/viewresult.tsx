import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './viewresult.css';

interface ObjectiveAnswer {
  question: string;
  selectedOption: string;
  correctOption: string;
}

interface ParsedResult {
  type: string;
  subject: string;
  studentClass: string;
  department: string;
  quizNumber: string;
  rollNo: string;
  score: number;
  answers?: ObjectiveAnswer[];
}

function ViewResult() {
  const navigate = useNavigate();
  const [results, setResults] = useState<ParsedResult[]>([]);
  const [filters, setFilters] = useState({
    subject: '',
    studentClass: '',
    department: '',
    rollNo: '',
  });
  const [selectedResult, setSelectedResult] = useState<ParsedResult | null>(null);

  useEffect(() => {
    const attemptedExams = JSON.parse(localStorage.getItem('attemptedExams') || '{}');
    const parsed: ParsedResult[] = [];

    Object.keys(attemptedExams).forEach((key) => {
      const [type, subject, studentClass, department, quizNumber, rollNo] = key.split('_');
      const examData = attemptedExams[key];
      parsed.push({
        type,
        subject,
        studentClass,
        department,
        quizNumber,
        rollNo,
        score: examData.score || 0,
        answers: examData.answers || [],
      });
    });

    setResults(parsed);
  }, []);

  const handleSearch = () => {
    const foundResult = results.find(
      (r) =>
        r.subject === filters.subject &&
        r.studentClass === filters.studentClass &&
        r.department === filters.department &&
        r.rollNo === filters.rollNo
    );

    if (!foundResult) {
      alert('❌ No record found! Either the student did not attempt the exam or entered details are incorrect.');
      setSelectedResult(null);
    } else {
      setSelectedResult(foundResult);
    }
  };

  return (
    <div className="vr-pro-page">
      {/* Navbar */}
      <nav className="vr-pro-navbar">
        <button className="vr-back-btn" onClick={() => navigate('/admindashboard')}>⟵</button>
        <h1>📊 Student Results Dashboard</h1>
      </nav>

      {/* Filters */}
      <div className="vr-pro-filters">
        <select
          value={filters.subject}
          onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
        >
          <option value="">Select Subject</option>
          <option value="Math">Math</option>
          <option value="Physics">Physics</option>
          <option value="Computer Science">Computer Science</option>
        </select>

        <select
          value={filters.studentClass}
          onChange={(e) => setFilters({ ...filters, studentClass: e.target.value })}
        >
          <option value="">Select Class</option>
          <option value="10th">10th</option>
          <option value="11th">11th</option>
          <option value="12th">12th</option>
        </select>

        <select
          value={filters.department}
          onChange={(e) => setFilters({ ...filters, department: e.target.value })}
        >
          <option value="">Select Department</option>
          <option value="Science">Science</option>
          <option value="Arts">Arts</option>
          <option value="Commerce">Commerce</option>
        </select>

        <input
          type="text"
          placeholder="Enter Roll No..."
          value={filters.rollNo}
          onChange={(e) => setFilters({ ...filters, rollNo: e.target.value })}
        />

        <button className="vr-search-btn" onClick={handleSearch}>🔍 Search</button>
      </div>

      {/* Result Card */}
      {selectedResult && (
        <div className="vr-pro-result-card">
          <div className="vr-pro-result-header">
            <h2>Result for Roll No: {selectedResult.rollNo}</h2>
            <p><strong>Subject:</strong> {selectedResult.subject} | <strong>Class:</strong> {selectedResult.studentClass} | <strong>Dept:</strong> {selectedResult.department}</p>
            <p className="vr-score">Score: {selectedResult.score}</p>
          </div>

          {/* Score Chart */}
          <div className="vr-pro-chart">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[{ name: selectedResult.rollNo, score: selectedResult.score }]}>
                <XAxis dataKey="name" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '10px', color:'#fff'}} />
                <Bar dataKey="score" fill="#00d4ff" radius={[10,10,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Answers Table */}
          {selectedResult.answers && selectedResult.answers.length > 0 && (
            <div className="vr-pro-answers-section">
              <h3>📝 Objective Answers</h3>
              <table className="vr-pro-answers-table">
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>Selected</th>
                    <th>Correct</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedResult.answers.map((ans, i) => (
                    <tr key={i}>
                      <td>{ans.question}</td>
                      <td className={ans.selectedOption === ans.correctOption ? 'vr-correct' : 'vr-incorrect'}>
                        {ans.selectedOption}
                      </td>
                      <td>{ans.correctOption}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ViewResult;
