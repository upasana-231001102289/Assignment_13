
import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",

  initialState: {
    search: "",
    department: "All",
    semester: "All",
    section: "All",
    subject: "All",
    date: new Date().toISOString().slice(0, 10),
    startDate: "",
    endDate: "",
    threshold: 45,
  },

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setDepartment: (state, action) => {
      state.department = action.payload;
    },

    setSemester: (state, action) => {
      state.semester = action.payload;
    },

    setSection: (state, action) => {
      state.section = action.payload;
    },

    setSubject: (state, action) => {
      state.subject = action.payload;
    },

    setDate: (state, action) => {
      state.date = action.payload;
    },

    setDateRange: (state, action) => {
      state.startDate = action.payload.startDate;
      state.endDate = action.payload.endDate;
    },

    setThreshold: (state, action) => {
      state.threshold = Number(action.payload);
    },

    resetFilters: () => ({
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
});

export const {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
  setSubject,
  setDate,
  setDateRange,
  setThreshold,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
