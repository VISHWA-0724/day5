import React from "react";
import "./App.css"; // ✅ reuse same css

function StudentCard({ id, name, course, onDelete }) {
  return (
    <div className="student-card">
      <div>
        <h2>{name}</h2>
        <p>{course}</p>
      </div>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

export default StudentCard;
