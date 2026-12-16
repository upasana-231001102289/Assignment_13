
import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

// Save attendance asynchronously
export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (record, { getState, rejectWithValue }) => {
    try {
      await new Promise((resolve) =>
        setTimeout(resolve, 700)
      );

      const records = getState().attendance.records;

      const existing = records.find(
        (item) =>
          item.studentId === record.studentId &&
          item.subject === record.subject &&
          item.date === record.date
      );

      return {
        ...record,
        id: existing?.id || `${record.studentId}-${record.subject}-${record.date}`,
      };
    } catch {
      return rejectWithValue("Failed to save attendance");
    }
  }
);

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: [],
    loading: false,
    error: null,
    success: false,
  },

  reducers: {
    markAttendance: (state, action) => {
      const record = action.payload;

      const existing = state.records.find(
        (item) =>
          item.studentId === record.studentId &&
          item.subject === record.subject &&
          item.date === record.date
      );

      if (existing) {
        existing.status = record.status;
      } else {
        state.records.push({
          ...record,
          id: `${record.studentId}-${record.subject}-${record.date}`,
        });
      }
    },

    updateAttendance: (state, action) => {
      const { id, status } = action.payload;

      const record = state.records.find(
        (item) => item.id === id
      );

      if (record) {
        record.status = status;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (item) => item.id !== action.payload
      );
    },

    clearAttendanceMessage: (state) => {
      state.success = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(saveAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(saveAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const existingIndex = state.records.findIndex(
          (item) => item.id === action.payload.id
        );

        if (existingIndex !== -1) {
          state.records[existingIndex] = action.payload;
        } else {
          state.records.push(action.payload);
        }
      })

      .addCase(saveAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Attendance failed";
      });
  },
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance,
  clearAttendanceMessage,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;
