import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { createExpense, editExpense } from "../features/expenseSlice";

export default function ExpenseForm({ editing, setEditing }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setAmount(editing.amount);
      setDate(editing.date);
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const expense = { title, amount, date, id: editing?.id };
    editing ? dispatch(editExpense(expense)) : dispatch(createExpense(expense));
    setTitle("");
    setAmount("");
    setDate("");
    setEditing(null);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 my-4">
      <input
        type="text"
        placeholder="Title"
        className="border p-2 rounded flex-1"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        className="border p-2 rounded w-28"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="date"
        className="border p-2 rounded"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button className="bg-green-600 text-white px-4 rounded">{editing ? "Update" : "Add"}</button>
    </form>
  );
}
