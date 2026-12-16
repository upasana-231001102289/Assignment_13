
import { configureStore } from "@reduxjs/toolkit";

import studentsReducer from "../features/students/studentsSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filtersReducer from "../features/filters/filtersSlice";

import loggerMiddleware from "../middleware/logger";

// Load saved data
const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// Create initial student state
const savedStudents = loadState("students", []);

const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
  },

  preloadedState: {
    students: {
      ids: savedStudents.map((student) => student.id),
      entities: Object.fromEntries(
        savedStudents.map((student) => [
          student.id,
          student,
        ])
      ),
      loading: false,
      error: null,
    },

    attendance: {
      records: loadState("attendance", []),
      loading: false,
      error: null,
    },

    filters: loadState("filters", {
      search: "",
      department: "All",
      semester: "All",
      section: "All",
      subject: "All",
      date: new Date().toISOString().slice(0, 10),
      startDate: "",
      endDate: "",
      threshold: 45,
    }),
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

// Save application data after Redux updates
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "students",
    JSON.stringify(
      Object.values(state.students.entities)
    )
  );

  localStorage.setItem(
    "attendance",
    JSON.stringify(state.attendance.records)
  );

  localStorage.setItem(
    "filters",
    JSON.stringify(state.filters)
  );
});

export { store };
