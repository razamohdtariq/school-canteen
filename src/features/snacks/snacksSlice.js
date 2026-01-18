import { createSlice } from "@reduxjs/toolkit";

const snacksSlice = createSlice({
  name: "snacks",
  initialState: [],
  reducers: {
    setSnacks: (state, action) => action.payload,
  },
});

export const { setSnacks } = snacksSlice.actions;
export default snacksSlice.reducer;
