
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/students/studentsSlice";

import {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
} from "../features/filters/filtersSlice";

import { selectFilteredStudents } from "../app/selectors";
import StudentForm from "../components/StudentForm";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);
  const filters = useSelector((state) => state.filters);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const saveStudent = (student) => {
    if (editing) {
      dispatch(updateStudent({ ...student, id: editing.id }));
    } else {
      const duplicate = students.some(
        (s) => s.studentId.toLowerCase() === student.studentId.toLowerCase()
      );

      if (duplicate) {
        alert("Student ID already exists!");
        return;
      }

      dispatch(
        addStudent({
          ...student,
          id: String(Date.now()),
        })
      );
    }

    setShowForm(false);
    setEditing(null);
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Student Management</h1>
          <p>Manage all registered students.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Student
        </button>
      </div>

      {showForm && (
        <StudentForm
          initialData={editing}
          onSave={saveStudent}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search by ID or name..."
            value={filters.search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />
        </div>

        <select
          value={filters.department}
          onChange={(e) => dispatch(setDepartment(e.target.value))}
        >
          <option value="All">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="BCA">BCA</option>
        </select>

        <select
          value={filters.semester}
          onChange={(e) => dispatch(setSemester(e.target.value))}
        >
          <option value="All">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={String(n)}>
              Semester {n}
            </option>
          ))}
        </select>

        <select
          value={filters.section}
          onChange={(e) => dispatch(setSection(e.target.value))}
        >
          <option value="All">All Sections</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Section</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.semester}</td>
                <td>{student.section}</td>
                <td>{student.email}</td>
                <td>
                  <button
                    className="icon-btn edit"
                    onClick={() => {
                      setEditing(student);
                      setShowForm(true);
                    }}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="icon-btn delete"
                    onClick={() => {
                      if (window.confirm("Delete this student?")) {
                        dispatch(deleteStudent(student.id));
                      }
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {students.length === 0 && (
              <tr>
                <td colSpan="7" className="empty-message">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;
