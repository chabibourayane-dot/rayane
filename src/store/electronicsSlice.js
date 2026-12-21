import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  income: 0,
  items: [
    { id: 1, name: "PC Portable", price: 7500, quantity: 1, selected: false },
    { id: 2, name: "Smartphone", price: 3200, quantity: 1, selected: false },
    { id: 3, name: "Casque Audio", price: 650, quantity: 1, selected: false },
    { id: 4, name: "Clavier Mécanique", price: 450, quantity: 1, selected: false },
    { id: 5, name: "Souris Sans Fil", price: 200, quantity: 1, selected: false },
  ],
};

const electronicsSlice = createSlice({
  name: "electronics",
  initialState,
  reducers: {
    setIncome: (state, action) => {
      const value = Number(action.payload);
      state.income = value >= 0 ? value : 0;
    },
    toggleSelectItem: (state, action) => {
      const item = state.items.find((el) => el.id === action.payload);
      if (item) {
        item.selected = !item.selected;
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.items.find((el) => el.id === action.payload);
      if (item) {
        item.selected = true;
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find((el) => el.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          item.selected = false;
        }
      }
    },
  },
});

export const {
  setIncome,
  toggleSelectItem,
  incrementQuantity,
  decrementQuantity,
} = electronicsSlice.actions;

export default electronicsSlice.reducer;
