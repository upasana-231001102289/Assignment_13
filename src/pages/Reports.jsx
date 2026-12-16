
import React from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  selectFilteredReports,
  selectAllStudents,
} from "../app/selectors";

import {
  setSearch,
  setSubject,
  setSemester,
  setDateRange,
  setThreshold,
} from "../features/filters/filtersSlice";

import { Download } from "lucide-react";

function Reports() {
  const dispatch = useDispatch();

  const reports = useSelector(selectFilteredReports);
  const students = useSelector(selectAllStudents);
  const filters = useSelector((state) => state.filters);

  const getStudent = (id) =>
    students.find((student) => student.id === id);

  const exportCSV = () => {
    const header = [
      "Student ID",
      "Student Name",
      "Subject",
      "Date",
      "Status",
    ];

    const rows = reports.map((record) => {
      const student = getStudent(record.studentId);

      return [
        student?.studentId || "",
        student?.name || record.studentName || "",
        record.subject,
        record.date,
        record.status,
      ];
    });

    const csv = [
      header,
      ...rows,
    ]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const total = reports.length;

  const attended = reports.filter(
    (r) => ["P", "PL", "E"].includes(r.status)
  ).length;

  const percentage =
    total === 0 ? 0 : (attended / total) * 100;

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Attendance Reports</h1>
          <p>Generate and download attendance reports.</p>
        </div>

        <button
          className="primary-btn"
          onClick={exportCSV}
          disabled={reports.length === 0}
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="report-filters">
        <div>
          <label>Student Search</label>
          <input
            placeholder="Search student ID or name"
            value={filters.search}
            onChange={(e) =>
              dispatch(setSearch(e.target.value))
            }
          />
        </div>

        <div>
          <label>Subject</label>
          <select
            value={filters.subject}
            onChange={(e) =>
              dispatch(setSubject(e.target.value))
            }
          >
            <option value="All">All Subjects</option>
            <option value="React JS">React JS</option>
            <option value="Java Programming">
              Java Programming
            </option>
            <option value="Database Management">
              Database Management
            </option>
            <option value="Computer Networks">
              Computer Networks
            </option>
            <option value="Artificial Intelligence">
              Artificial Intelligence
            </option>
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
          <label>Start Date</label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              dispatch(setDateRange({
                startDate: e.target.value,
                endDate: filters.endDate,
              }))
            }
          />
        </div>

        <div>
          <label>End Date</label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              dispatch(setDateRange({
                startDate: filters.startDate,
                endDate: e.target.value,
              }))
            }
          />
        </div>

        <div>
          <label>Low Attendance Threshold (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={filters.threshold}
            onChange={(e) =>
              dispatch(setThreshold(e.target.value))
            }
          />
        </div>
      </div>

      <div className="report-summary">
        <div>
          <p>Total Attendance Records</p>
          <h2>{total}</h2>
        </div>

        <div>
          <p>Attended Records</p>
          <h2>{attended}</h2>
        </div>

        <div>
          <p>Overall Attendance</p>
          <h2>{percentage.toFixed(1)}%</h2>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((record) => {
              const student = getStudent(record.studentId);

              return (
                <tr key={record.id}>
                  <td>{student?.studentId}</td>
                  <td>
                    {student?.name || record.studentName}
                  </td>
                  <td>{record.subject}</td>
                  <td>{record.date}</td>
                  <td>
                    <span className={`status-badge ${record.status}`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              );
            })}

            {reports.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-message">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
