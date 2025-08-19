import React, { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css"; // ✅ import styles

function StudentDirectory() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !course.trim()) return;
    const newStudent = { id: Date.now(), name, course };
    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="student-directory">
      <h1>🎓 Student Directory</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      {students.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>
          No students added yet.
        </p>
      ) : (
        students.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            course={student.course}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}

export default StudentDirectory;
