// src/features/students/studentsSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getStudents, createStudent } from "../../services/api";

/* -------------------- Thunks -------------------- */

// Fetch all students
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const response = await getStudents();
    return response.data;
  },
);

// Create new student
export const addStudent = createAsyncThunk(
  "students/addStudent",
  async (studentData) => {
    const response = await createStudent(studentData);
    return response.data;
  },
);

/* -------------------- Slice -------------------- */

const studentsSlice = createSlice({
  name: "students",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },

  reducers: {
    // Update total spent for a student
    updateTotalSpent: (state, action) => {
      const { studentId, amount } = action.payload;

      const student = state.list.find(
        (s) => String(s.id) === String(studentId),
      );

      if (student) {
        student.totalSpent += amount;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch students
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add student
      .addCase(addStudent.pending, (state) => {
        state.loading = true;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(addStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

/* -------------------- Exports -------------------- */

export const { updateTotalSpent } = studentsSlice.actions;
export default studentsSlice.reducer;
