
import React from "react";

const statuses = [
  { value: "P", label: "Present", color: "present" },
  { value: "A", label: "Absent", color: "absent" },
  { value: "PL", label: "Internship Placed", color: "placed" },
  { value: "E", label: "Official Engagement", color: "engagement" },
];

function AttendanceTable({
  students,
  records,
  onStatusChange,
}) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Department</th>
            <th>Attendance Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            const record = records.find(
              (r) => r.studentId === student.id
            );

            return (
              <tr key={student.id}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.department}</td>

                <td>
                  <select
                    className={`status-select ${
                      record?.status || ""
                    }`}
                    value={record?.status || ""}
                    onChange={(e) =>
                      onStatusChange(student, e.target.value)
                    }
                  >
                    <option value="" disabled>
                      Select Status
                    </option>

                    {statuses.map((status) => (
                      <option
                        key={status.value}
                        value={status.value}
                      >
                        {status.value} - {status.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            );
          })}

          {students.length === 0 && (
            <tr>
              <td colSpan="4" className="empty-message">
                No registered students for this class.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
