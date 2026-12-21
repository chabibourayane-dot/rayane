import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    valueCounter: 0,
  },

  reducers: {
    increment: (state) => {
      state.valueCounter += 1;
    },

    decrement: (state) => {
      state.valueCounter -= 1;
    },

    add: (state, action) => {
      state.valueCounter += action.payload;
    },
  },
});

export const { increment, decrement, add } = counterSlice.actions
export default counterSlice.reducer;
