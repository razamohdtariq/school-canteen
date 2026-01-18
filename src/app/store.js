import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "../features/students/studentsSlice";
import ordersReducer from "../features/orders/ordersSlice";

const store = configureStore({
  reducer: {
    students: studentsReducer,
    orders: ordersReducer,
  },
});

export default store; // ✅ IMPORTANT
