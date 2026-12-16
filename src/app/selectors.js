
import { createSelector } from "@reduxjs/toolkit";

import { studentSelectors } from "../features/students/studentsSlice.js";

// All students
export const selectAllStudents = (state) =>
  studentSelectors.selectAll(state) || [];

// All attendance records
export const selectAllAttendance = (state) =>
  state.attendance?.records || [];

// All filters
export const selectFilters = (state) => ({
  search: "",
  department: "All",
  semester: "All",
  section: "All",
  subject: "All",
  date: new Date().toISOString().slice(0, 10),
  startDate: "",
  endDate: "",
  threshold: 45,
  ...state.filters,
});
// Filter students
export const selectFilteredStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) => {
    return students.filter((student) => {
      const searchMatch =
        student.name.toLowerCase().includes(
          filters.search.toLowerCase()
        ) ||
        student.studentId.toLowerCase().includes(
          filters.search.toLowerCase()
        );

      const departmentMatch =
        filters.department === "All" ||
        student.department === filters.department;

      const semesterMatch =
        filters.semester === "All" ||
        student.semester === filters.semester;

      const sectionMatch =
        filters.section === "All" ||
        student.section === filters.section;

      return (
        searchMatch &&
        departmentMatch &&
        semesterMatch &&
        sectionMatch
      );
    });
  }
);

// Attendance percentage for each student
export const selectStudentAttendance = createSelector(
  [selectAllStudents, selectAllAttendance],
  (students, records) => {
    return students.map((student) => {
      const studentRecords = records.filter(
        (record) => record.studentId === student.id
      );

      const total = studentRecords.length;

      const attended = studentRecords.filter(
        (record) =>
          ["P", "PL", "E"].includes(record.status)
      ).length;

      const percentage =
        total === 0 ? 0 : (attended / total) * 100;

      return {
        ...student,
        total,
        attended,
        absent: total - attended,
        percentage: Number(percentage.toFixed(2)),
      };
    });
  }
);

// Dashboard summary
export const selectAttendanceSummary = createSelector(
  [selectAllStudents, selectAllAttendance, selectFilters],
  (students, records, filters) => {
    const filteredRecords = records.filter(
      (record) =>
        record.date === filters.date &&
        (filters.subject === "All" ||
          record.subject === filters.subject) &&
        students.some(
          (student) =>
            student.id === record.studentId &&
            (filters.department === "All" ||
              student.department === filters.department) &&
            (filters.semester === "All" ||
              student.semester === filters.semester) &&
            (filters.section === "All" ||
              student.section === filters.section)
        )
    );

    return {
      total: filteredRecords.length,
      present: filteredRecords.filter(
        (r) => r.status === "P"
      ).length,
      absent: filteredRecords.filter(
        (r) => r.status === "A"
      ).length,
      placed: filteredRecords.filter(
        (r) => r.status === "PL"
      ).length,
      engagement: filteredRecords.filter(
        (r) => r.status === "E"
      ).length,
      late: 0,
      totalStudents: students.length,
    };
  }
);

// Students below attendance threshold
export const selectLowAttendance = createSelector(
  [selectStudentAttendance, selectFilters],
  (students, filters) =>
    students.filter(
      (student) =>
        student.total > 0 &&
        student.percentage < filters.threshold
    )
);

// Report filtering
export const selectFilteredReports = createSelector(
  [selectAllAttendance, selectAllStudents, selectFilters],
  (records, students, filters) => {
    return records.filter((record) => {
      const student = students.find(
        (s) => s.id === record.studentId
      );

      if (!student) return false;

      const dateMatch =
        (!filters.startDate ||
          record.date >= filters.startDate) &&
        (!filters.endDate ||
          record.date <= filters.endDate);

      const subjectMatch =
        filters.subject === "All" ||
        record.subject === filters.subject;

      const studentMatch =
        !filters.search ||
        student.name.toLowerCase().includes(
          filters.search.toLowerCase()
        ) ||
        student.studentId.toLowerCase().includes(
          filters.search.toLowerCase()
        );

      const semesterMatch =
        filters.semester === "All" ||
        student.semester === filters.semester;

      return (
        dateMatch &&
        subjectMatch &&
        studentMatch &&
        semesterMatch
      );
    });
  }
);
