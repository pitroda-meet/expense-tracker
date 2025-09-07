import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export const getExpenses = async () => {
  const response = await api.get("/ExpenseController.php");
  return response.data;
};

export const addExpense = async (expense) => {
  const response = await api.post("/ExpenseController.php", expense);
  return response.data;
};

export const updateExpense = async (expense) => {
  const res = await api.put("/ExpenseController.php", expense);
  return res.data;
};

export const deleteExpense = async (id) => {
  const response = await api.delete(`/ExpenseController.php/?id=${id}`);
  return response.data;
};
