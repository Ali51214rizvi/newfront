import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./studentattendence.css";

interface AttendanceRecord {
  name: string;
  rollNo: string;
  subject: string;
  class: string;
  department: string;
  quizNumber: string;
  attendedAt: string;
}

function StudentAttendence() {
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>([]);
  const [filteredData, setFilteredData] = useState<AttendanceRecord[]>([]);

  const [subject, setSubject] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [department, setDepartment] = useState("");
  const [quizNumber, setQuizNumber] = useState("");

  const navigate = useNavigate();

  // Load attendance from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("examAttendance") || "[]");
    setAttendanceData(stored);
  }, []);

  const handleFilter = () => {
    if (!subject || !studentClass || !department || !quizNumber) {
      alert("⚠️ Please fill all fields to filter attendance.");
      return;
    }

    const filtered = attendanceData.filter(
      (rec) =>
        rec.subject === subject &&
        rec.class === studentClass &&
        rec.department === department &&
        rec.quizNumber === quizNumber
    );
    setFilteredData(filtered);
  };

  return (
    <div className="attendance-wrapper">
      {/* Navbar */}
      <nav className="attendance-navbar">
        <button className="att-back-btn" onClick={() => navigate("/admindashboard")}>⟵</button>
        <h1>Student Attendance</h1>
      </nav>

      {/* Filter Section */}
      <div className="attendance-filter-card">
        <h2>Filter Exam Attendance</h2>
        <div className="filter-inputs">
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Select Subject</option>
            <option value="Math">Math</option>
            <option value="Physics">Physics</option>
            <option value="Computer">Computer</option>
          </select>

          <select value={studentClass} onChange={(e) => setStudentClass(e.target.value)}>
            <option value="">Select Class</option>
            <option value="10th">10th</option>
            <option value="11th">11th</option>
            <option value="12th">12th</option>
          </select>

          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">Select Department</option>
            <option value="Science">Science</option>
            <option value="Arts">Arts</option>
            <option value="Commerce">Commerce</option>
          </select>

          <input
            type="text"
            placeholder="Enter Quiz Number"
            value={quizNumber}
            onChange={(e) => setQuizNumber(e.target.value)}
          />

          <button onClick={handleFilter}>View Attendance</button>
        </div>
      </div>

      {/* Attendance List */}
      <div className="attendance-list-card">
        <h2>Attendance List</h2>
        {filteredData.length === 0 ? (
          <p className="no-attendance-msg">No students attended yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Roll No</th>
                <th>Attended At</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((student, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.rollNo}</td>
                  <td>{new Date(student.attendedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StudentAttendence;
