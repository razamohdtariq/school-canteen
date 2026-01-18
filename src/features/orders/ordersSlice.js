// src/features/orders/ordersSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createOrder } from "../../services/api";

/* -------------------- Thunks -------------------- */

// Add new order
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData) => {
    const response = await createOrder(orderData);

    // Persist orders in localStorage (mock persistence)
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, response.data]),
    );

    return response.data;
  },
);

/* -------------------- Slice -------------------- */

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    list: JSON.parse(localStorage.getItem("orders")) || [],
    loading: false,
    error: null,
  },

  reducers: {
    // Clear all orders (optional utility)
    clearOrders: (state) => {
      state.list = [];
      localStorage.removeItem("orders");
    },
  },

  extraReducers: (builder) => {
    builder
      // Place order
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

/* -------------------- Exports -------------------- */

export const { clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
