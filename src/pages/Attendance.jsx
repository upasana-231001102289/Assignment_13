
import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setDate,
  setSubject,
  setSemester,
  setSection,
  setDepartment,
} from "../features/filters/filtersSlice";

import {
  markAttendance,
  saveAttendance,
} from "../features/attendance/attendanceSlice";

import { selectAllStudents } from "../app/selectors";

import AttendanceTable from "../components/AttendanceTable";

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(selectAllStudents);
  const records = useSelector(
    (state) => state.attendance.records
  );

  const filters = useSelector((state) => state.filters);

  const { loading, error, success } = useSelector(
    (state) => state.attendance
  );

  const [draft, setDraft] = useState({});

  const subjects = [
    "React JS",
    "Java Programming",
    "Database Management",
    "Computer Networks",
    "Artificial Intelligence",
  ];

  const classStudents = useMemo(() => {
    return students.filter(
      (student) =>
        (filters.department === "All" ||
          student.department === filters.department) &&
        (filters.semester === "All" ||
          student.semester === filters.semester) &&
        (filters.section === "All" ||
          student.section === filters.section)
    );
  }, [
    students,
    filters.department,
    filters.semester,
    filters.section,
  ]);

  const classRecords = records.filter(
    (record) =>
      record.date === filters.date &&
      record.subject === filters.subject
  );

  const handleStatusChange = (student, status) => {
    setDraft((old) => ({
      ...old,
      [student.id]: {
        studentId: student.id,
        studentName: student.name,
        subject: filters.subject,
        date: filters.date,
        status,
      },
    }));
  };

  const saveAllAttendance = async () => {
    if (filters.subject === "All") {
      alert("Please select a subject.");
      return;
    }

    if (!filters.date) {
      alert("Please select a date.");
      return;
    }

    const entries = classStudents
      .map((student) => {
        const existing = classRecords.find(
          (r) => r.studentId === student.id
        );

        return (
          draft[student.id] ||
          (existing
            ? {
                studentId: student.id,
                studentName: student.name,
                subject: filters.subject,
                date: filters.date,
                status: existing.status,
              }
            : null)
        );
      })
      .filter(Boolean);

    if (entries.length !== classStudents.length) {
      alert("Please mark attendance for every student.");
      return;
    }

    for (const entry of entries) {
      const result = await dispatch(saveAttendance(entry));

      if (!saveAttendance.fulfilled.match(result)) {
        alert(result.payload || "Unable to save attendance.");
        return;
      }
    }

    setDraft({});
    alert("Attendance saved successfully!");
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Attendance Management</h1>
          <p>Mark and update daily student attendance.</p>
        </div>
      </div>

      <div className="attendance-filters">
        <div>
          <label>Date</label>
          <input
            type="date"
            value={filters.date}
            onChange={(e) => dispatch(setDate(e.target.value))}
          />
        </div>

        <div>
          <label>Subject</label>
          <select
            value={filters.subject}
            onChange={(e) => dispatch(setSubject(e.target.value))}
          >
            <option value="All">Select Subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Department</label>
          <select
            value={filters.department}
            onChange={(e) =>
              dispatch(setDepartment(e.target.value))
            }
          >
            <option value="All">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="BCA">BCA</option>
          </select>
        </div>

        <div>
          <label>Semester</label>
          <select
            value={filters.semester}
            onChange={(e) =>
              dispatch(setSemester(e.target.value))
            }
          >
            <option value="All">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={String(n)}>
                Semester {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Section</label>
          <select
            value={filters.section}
            onChange={(e) =>
              dispatch(setSection(e.target.value))
            }
          >
            <option value="All">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>
      </div>

      <div className="attendance-card">
        <div className="attendance-card-heading">
          <h2>Class Attendance</h2>
          <span>{classStudents.length} Students</span>
        </div>

        <AttendanceTable
          students={classStudents}
          records={classRecords}
          onStatusChange={handleStatusChange}
        />

        {error && <p className="error">{error}</p>}

        {success && (
          <p className="success">Attendance saved successfully!</p>
        )}

        <button
          className="primary-btn save-btn"
          onClick={saveAllAttendance}
          disabled={loading || classStudents.length === 0}
        >
          {loading ? "Saving..." : "Save Attendance"}
        </button>
      </div>
    </div>
  );
}

export default Attendance;
