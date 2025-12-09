import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./subjective.css";

interface Question {
  question: string;
}

function Subjective() {
  const [subject, setSubject] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [department, setDepartment] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const [totalTime, setTotalTime] = useState("");
  const [quizNumber, setQuizNumber] = useState("");
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [showReport, setShowReport] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }
    setQuestions([...questions, { question }]);
    setQuestion("");
  };

  const handleDone = () => {
    // Either at least one question OR a file must exist
    if (questions.length === 0 && !file) {
      alert("Please add at least one question or upload a past paper.");
      return;
    }
    setShowReport(true);
  };

  const handleUpload = () => {
    if (!subject || !studentClass || !department || !totalMarks || !totalTime || !quizNumber) {
      alert("Please fill in all exam details before uploading.");
      return;
    }

    if (questions.length === 0 && !file) {
      alert("You must add at least one question or upload a past paper.");
      return;
    }

    const newExam = {
      type: "subjective",
      subject,
      studentClass,
      department,
      totalMarks,
      totalTime,
      quizNumber,
      questions: questions.length > 0 ? questions : [],
      pastPaper: file ? URL.createObjectURL(file) : null,
    };

    const allExams = JSON.parse(localStorage.getItem("uploadedExams") || "[]");
    allExams.push(newExam);
    localStorage.setItem("uploadedExams", JSON.stringify(allExams));

    alert("Exam uploaded successfully! It is now available to students.");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      // If it's an image, generate preview
      if (e.target.files[0].type.startsWith("image/")) {
        setFilePreview(URL.createObjectURL(e.target.files[0]));
      } else {
        setFilePreview(null);
      }
    }
  };

  return (
    <div className="subjective-container">
      {/* Navbar */}
      <nav className="subjective-navbar">
        <button className="subback-btn" onClick={() => navigate("/admindashboard")}>⟵</button>
        <h1 className="navbar-title">Upload Subjective Exam</h1>
      </nav>

      {!showReport ? (
        <form className="subjective-form" onSubmit={handleSubmit}>
          <div className="exam-details">
            <label>
              Select Subject:
              <select value={subject} onChange={(e) => setSubject(e.target.value)} required>
                <option value="">-- Choose Subject --</option>
                <option value="Math">Math</option>
                <option value="Physics">Physics</option>
                <option value="Computer">Computer</option>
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
            <input
              type="text"
              placeholder="Quiz Number"
              value={quizNumber}
              onChange={(e) => setQuizNumber(e.target.value)}
              required
            />
          </div>

          <label>Question:</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter the question here..."
          />

          {/* Past Paper Upload */}
          <div className="file-upload">
            <label>Upload Past Question Paper (optional):</label>
            <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} />
            {filePreview && <img src={filePreview} alt="Past Paper Preview" className="file-preview" />}
          </div>

          <div className="form-buttons">
            <button type="submit">Add Question</button>
            <button type="button" onClick={handleDone} className="done-button">Done</button>
          </div>
        </form>
      ) : (
        <div className="report-section">
          <h2>Subjective Question Report</h2>
          <ul>
            {questions.map((q, index) => (
              <li key={index}><strong>Q{index + 1}:</strong> {q.question}</li>
            ))}
            {file && !questions.length && (
              <li><strong>Past Paper Uploaded:</strong> {file.name}</li>
            )}
          </ul>
          <button onClick={handleUpload} className="upload-button">Upload Exam</button>
        </div>
      )}
    </div>
  );
}

export default Subjective;
