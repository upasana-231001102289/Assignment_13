
import React, { useEffect, useState } from "react";

const emptyStudent = {
  studentId: "",
  name: "",
  department: "CSE",
  semester: "1",
  section: "A",
  email: "",
};

function StudentForm({ initialData, onSave, onCancel }) {
  const [student, setStudent] = useState(emptyStudent);

  useEffect(() => {
    setStudent(initialData || emptyStudent);
  }, [initialData]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(student);
    setStudent(emptyStudent);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{initialData ? "Edit Student" : "Add New Student"}</h2>

      <div className="form-grid">
        <input
          name="studentId"
          placeholder="Student ID"
          value={student.studentId}
          onChange={handleChange}
          required
        />

        <input
          name="name"
          placeholder="Full Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <select
          name="department"
          value={student.department}
          onChange={handleChange}
        >
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
          <option value="BCA">BCA</option>
        </select>

        <select
          name="semester"
          value={student.semester}
          onChange={handleChange}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={String(n)}>
              Semester {n}
            </option>
          ))}
        </select>

        <select
          name="section"
          value={student.section}
          onChange={handleChange}
        >
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={student.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {initialData ? "Update Student" : "Add Student"}
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
