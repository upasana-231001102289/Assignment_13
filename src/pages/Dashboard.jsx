
import React from "react";
import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import {
  selectAllStudents,
  selectAllAttendance,
  selectLowAttendance,
  selectAttendanceSummary
} from "../app/selectors.js";
function Dashboard() {
  const students = useSelector(selectAllStudents);
  const attendance = useSelector(selectAllAttendance);
  const lowAttendance = useSelector(selectLowAttendance);
  const summary = useSelector(selectAttendanceSummary);

  const totalStudents = students.length;
  const totalRecords = attendance.length;

  const presentCount = attendance.filter(
    (record) => record.status === "P"
  ).length;

  const absentCount = attendance.filter(
    (record) => record.status === "A"
  ).length;

  const placedCount = attendance.filter(
    (record) => record.status === "PL"
  ).length;

  const engagementCount = attendance.filter(
    (record) => record.status === "E"
  ).length;

  const pieData = [
    { name: "Present", value: presentCount },
    { name: "Absent", value: absentCount },
    { name: "Internship Placed", value: placedCount },
    { name: "Official Engagement", value: engagementCount }
  ].filter((item) => item.value > 0);

  const COLORS = ["#16a34a", "#ef4444", "#3b82f6", "#f59e0b"];

  const attendancePercentage =
    totalRecords > 0
      ? (
          ((presentCount + placedCount + engagementCount) /
            totalRecords) *
          100
        ).toFixed(1)
      : 0;

  const departmentData = Object.values(
    students.reduce((acc, student) => {
      const department = student.department || "Other";

      if (!acc[department]) {
        acc[department] = {
          department,
          students: 0
        };
      }

      acc[department].students += 1;

      return acc;
    }, {})
  );

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Student Attendance Management Overview</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h2>{totalStudents}</h2>
          <p>Registered students</p>
        </div>

        <div className="stat-card">
          <h3>Total Attendance</h3>
          <h2>{totalRecords}</h2>
          <p>Attendance records</p>
        </div>

        <div className="stat-card">
          <h3>Attendance Rate</h3>
          <h2>{attendancePercentage}%</h2>
          <p>Overall attendance</p>
        </div>

        <div className="stat-card">
          <h3>Low Attendance</h3>
          <h2>{lowAttendance.length}</h2>
          <p>Students below threshold</p>
        </div>
      </div>

      {/* Attendance Statistics */}
      <div className="dashboard-charts">
        <div className="chart-card">
          <h2>Attendance Distribution</h2>

          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty-message">
              No attendance data available. Mark attendance to view the chart.
            </p>
          )}
        </div>

        <div className="chart-card">
          <h2>Students by Department</h2>

          {departmentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="students"
                  fill="#5f7f7a"
                  name="Students"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty-message">
              Add students to view department statistics.
            </p>
          )}
        </div>
      </div>

      {/* Attendance Summary */}
      <div className="dashboard-section">
        <h2>Attendance Summary</h2>

        <div className="summary-grid">
          <div className="summary-item">
            <span>Present</span>
            <strong>{presentCount}</strong>
          </div>

          <div className="summary-item">
            <span>Absent</span>
            <strong>{absentCount}</strong>
          </div>

          <div className="summary-item">
            <span>Internship Placed</span>
            <strong>{placedCount}</strong>
          </div>

          <div className="summary-item">
            <span>Official Engagement</span>
            <strong>{engagementCount}</strong>
          </div>
        </div>
      </div>

      {/* Low Attendance Students */}
      <div className="dashboard-section">
        <h2>Low Attendance Students</h2>

        {lowAttendance.length > 0 ? (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Attendance %</th>
                </tr>
              </thead>

              <tbody>
                {lowAttendance.map((student) => (
                  <tr key={student.id}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>
                      <span className="attendance-warning">
                        {student.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-message">
            No students with low attendance found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
