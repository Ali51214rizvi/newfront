import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./checkexam.css";

interface Submission {
  subject: string;
  class: string;
  department: string;
  rollNo: string;
  answers: string[];
  quizNumber: string;
  submittedAt: string;
  pastPaper?: string;
}

interface GradedSubmission extends Submission {
  marks: number[];
  totalMarks: number;
  gradedAt: string;
}

function CheckExam() {
  const [submissions, setSubmissions] = useState<{ [key: string]: Submission }>({});
  const [filtered, setFiltered] = useState<Submission | null>(null);
  const [marks, setMarks] = useState<number[]>([]);
  const [totalMarks, setTotalMarks] = useState(0);
  const [isGraded, setIsGraded] = useState(false);

  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [rollNo, setRollNo] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("subjectiveSubmissions") || "{}");
    setSubmissions(stored);
  }, []);

  const handleSearch = () => {
    if (!selectedSubject || !selectedClass || !selectedDept || !rollNo) {
      alert("⚠️ Please fill all the fields.");
      return;
    }

    const key = `${selectedSubject}_${selectedClass}_${selectedDept}_${rollNo}`;
    const found = submissions[key];

    if (found) {
      setFiltered(found);
      const gradedData = JSON.parse(localStorage.getItem("subjectiveGrades") || "{}");
      if (gradedData[key]) {
        setMarks(gradedData[key].marks);
        setTotalMarks(gradedData[key].totalMarks);
        setIsGraded(true);
      } else {
        setMarks(new Array(found.answers.length).fill(0));
        setTotalMarks(0);
        setIsGraded(false);
      }
    } else {
      alert("❌ No submission found for this student.");
      setFiltered(null);
    }
  };

  const handleMarkChange = (index: number, value: string) => {
    const newMarks = [...marks];
    newMarks[index] = Number(value) || 0;
    setMarks(newMarks);
    setTotalMarks(newMarks.reduce((a, b) => a + b, 0));
  };

  const handleSaveGrades = () => {
    if (!filtered) return;

    const gradedSubmission: GradedSubmission = {
      ...filtered,
      marks,
      totalMarks,
      gradedAt: new Date().toISOString(),
    };

    const existingGrades = JSON.parse(localStorage.getItem("subjectiveGrades") || "{}");
    const key = `${filtered.subject}_${filtered.class}_${filtered.department}_${filtered.rollNo}`;
    existingGrades[key] = gradedSubmission;

    localStorage.setItem("subjectiveGrades", JSON.stringify(existingGrades));
    alert("✅ Grades saved successfully!");
    setIsGraded(true);
  };

  const subjects = ["Math", "Physics", "Computer"];
  const classes = ["10th", "11th", "12th"];
  const departments = ["Science", "Arts", "Commerce"];

  return (
    <div className="checkexam-wrapper">
      {/* Navbar */}
      <nav className="checkexam-navbar">
        <button className="ce-back-btn" onClick={() => navigate("/admindashboard")}>⟵</button>
        <h1>Check Subjective Exams</h1>
      </nav>

      {/* Filter Card */}
      <div className="checkexam-filter-card">
        <h2>Search Submission</h2>
        <div className="filter-inputs">
          <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
            <option value="">Select Subject</option>
            {subjects.map((s, i) => <option key={i} value={s}>{s}</option>)}
          </select>
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
            <option value="">Select Class</option>
            {classes.map((c, i) => <option key={i} value={c}>{c}</option>)}
          </select>
          <select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
            <option value="">Select Department</option>
            {departments.map((d, i) => <option key={i} value={d}>{d}</option>)}
          </select>
          <input
            type="text"
            placeholder="Enter Roll No"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />
          <button onClick={handleSearch}>View Submission</button>
        </div>
      </div>

      {/* Result Card */}
      {filtered && (
        <div className="checkexam-result-card">
          <div className="exam-info">
            <h3>Exam Details</h3>
            <p><strong>Subject:</strong> {filtered.subject}</p>
            <p><strong>Class:</strong> {filtered.class}</p>
            <p><strong>Department:</strong> {filtered.department}</p>
            <p><strong>Roll No:</strong> {filtered.rollNo}</p>
            <p><strong>Submitted At:</strong> {new Date(filtered.submittedAt).toLocaleString()}</p>
            {filtered.pastPaper && (
              <p><strong>Past Paper:</strong> 
                <a href={filtered.pastPaper} target="_blank" rel="noopener noreferrer" className="past-paper-link">
                  View / Download
                </a>
              </p>
            )}
          </div>

          <div className="answers-section">
            <h3>Student Answers</h3>
            {filtered.answers.map((ans, i) => (
              <div key={i} className="answer-card">
                <p><strong>Q{i + 1}:</strong></p>
                <textarea readOnly value={ans} />
                <input
                  type="number"
                  min={0}
                  placeholder="Marks"
                  value={marks[i] || ""}
                  onChange={(e) => handleMarkChange(i, e.target.value)}
                  disabled={isGraded}
                />
              </div>
            ))}
          </div>

          <div className="total-marks">
            <p><strong>Total Marks:</strong> {totalMarks}</p>
          </div>

          {!isGraded && <button className="save-grades-btn" onClick={handleSaveGrades}>Save Grades</button>}
          {isGraded && <p className="graded-msg">✅ Marks already saved.</p>}
        </div>
      )}
    </div>
  );
}

export default CheckExam;
