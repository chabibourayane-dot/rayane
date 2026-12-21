import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  income: 2000,
  expenses: [
    { id: 1, name: "Ordinateur", amount: 300 },
  ],
};

const expenseSlice = createSlice({
  name: "expense",
  initialState,
  reducers: {
    setIncome: (state, action) => {
      state.income = Number(action.payload) || 0;
    },
    addExpense: (state, action) => {
      state.expenses.push({
        id: Date.now(),
        name: action.payload.name,
        amount: Number(action.payload.amount),
      });
    },
  },
});

export const { setIncome, addExpense } = expenseSlice.actions;
export default expenseSlice.reducer;
