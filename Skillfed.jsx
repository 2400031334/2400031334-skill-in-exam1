import React, { useState } from "react";

function AttendanceTracker() {
  const students = ["Aarav", "Diya", "Rohan", "Priya", "Kiran"];
  const [presentCount, setPresentCount] = useState(0);
  const [attendance, setAttendance] = useState(
    new Array(students.length).fill(false)
  );

  const handleCheck = (index) => {
    const updated = [...attendance];
    updated[index] = !updated[index];
    setAttendance(updated);

    const count = updated.filter((status) => status).length;
    setPresentCount(count);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Attendance Tracker</h2>
      <ul style={{ listStyle: "none" }}>
        {students.map((student, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={attendance[index]}
                onChange={() => handleCheck(index)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <h3>Total Present: {presentCount}</h3>
    </div>
  );
}

export default AttendanceTracker;
