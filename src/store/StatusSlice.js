import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: 1, name: "Wi-Fi", active: false },
    { id: 2, name: "Bluetooth", active: false },
    { id: 3, name: "GPS", active: false },
  ],
};

const statusSlice = createSlice({
  name: "status",
  initialState,
  reducers: {
    toggleItem: (state, action) => {
      const item = state.items.find((el) => el.id === action.payload);
      if (item) {
        item.active = !item.active;
      }
    },
  },
});

export const { toggleItem } = statusSlice.actions;
export default statusSlice.reducer;
