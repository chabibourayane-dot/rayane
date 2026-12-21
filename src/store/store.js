import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import switchReducer from "./switchSlice";
import statusReducer from "./statusSlice";
import expenseReducer from "./expenseSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    switch: switchReducer,
    status: statusReducer,
    expense: expenseReducer,
  },
});
