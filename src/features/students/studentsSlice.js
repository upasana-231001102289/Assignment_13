
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";

import axios from "axios";

// Normalize student records
const studentsAdapter = createEntityAdapter({
  selectId: (student) => student.id,
});

// Fetch students asynchronously
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      // Simulated REST API
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      return response.data.map((user, index) => ({
        id: String(index + 1),
        studentId: `STU${String(index + 1).padStart(3, "0")}`,
        name: user.name,
        department: ["CSE", "IT", "ECE"][index % 3],
        semester: String((index % 6) + 1),
        section: index % 2 === 0 ? "A" : "B",
        email: user.email.toLowerCase(),
      }));
    } catch (error) {
      return rejectWithValue(
        "Unable to fetch students"
      );
    }
  }
);

// Save student asynchronously (simulated)
export const saveStudent = createAsyncThunk(
  "students/saveStudent",
  async (student, { rejectWithValue }) => {
    try {
      await new Promise((resolve) =>
        setTimeout(resolve, 700)
      );

      return {
        ...student,
        id: student.id || String(Date.now()),
      };
    } catch {
      return rejectWithValue("Unable to save student");
    }
  }
);

const initialState = studentsAdapter.getInitialState({
  loading: false,
  error: null,
});

const studentsSlice = createSlice({
  name: "students",
  initialState,

  reducers: {
    addStudent: (state, action) => {
      studentsAdapter.addOne(state, {
        ...action.payload,
        id: action.payload.id || String(Date.now()),
      });
    },

    updateStudent: (state, action) => {
      studentsAdapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload,
      });
    },

    deleteStudent: (state, action) => {
      studentsAdapter.removeOne(state, action.payload);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        studentsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(saveStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(saveStudent.fulfilled, (state, action) => {
        state.loading = false;
        studentsAdapter.upsertOne(state, action.payload);
      })

      .addCase(saveStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentsSlice.actions;

export const studentSelectors =
  studentsAdapter.getSelectors(
    (state) => state.students
  );

export default studentsSlice.reducer;
