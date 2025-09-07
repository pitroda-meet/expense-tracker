import { createSlice } from "@reduxjs/toolkit";
import { addExpense, deleteExpense, getExpenses, updateExpense } from "./ExpenseService";

const expenceSlice = createSlice({
  name: "expense",
  initialState: {
    expenses: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess(state, action) {
      state.loading = false;
      state.expenses = action.payload;
    },
    fetchFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchFailure, fetchSuccess, fetchStart } = expenceSlice.actions;
export const fetchExpenses = () => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const data = await getExpenses();
    dispatch(fetchSuccess(data));
  } catch (err) {
    dispatch(fetchFailure(err.message));
  }
};

export const createExpense = (expense) => async (dispatch) => {
  dispatch(fetchStart());
  try {
    await addExpense(expense);
    dispatch(fetchExpenses());
  } catch (err) {
    dispatch(fetchFailure(err.message));
  }
};

export const editExpense = (expense) => async (dispatch) => {
  dispatch(fetchStart());
  try {
    await updateExpense(expense);
    dispatch(fetchExpenses());
  } catch (err) {
    dispatch(fetchFailure(err.message));
  }
};

export const removeExpense = (id) => async (dispatch) => {
  dispatch(fetchStart());
  try {
    await deleteExpense(id);
    dispatch(fetchExpenses());
  } catch (err) {
    dispatch(fetchFailure(err.message));
  }
};

export default expenceSlice.reducer;
