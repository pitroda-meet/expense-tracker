import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchExpenses, removeExpense } from "../features/expenseSlice";

export default function ExpenseList({ setEditing }) {
  const dispatch = useDispatch();
  const { expenses } = useSelector((state) => state.expenses);

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  return (
    <div className="mt-4">
      {expenses.length === 0 && <p>No expenses found.</p>}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Title</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Date</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp.id} className="border-t text-center">
              <td className="p-2">{exp.title}</td>
              <td className="p-2">₹{exp.amount}</td>
              <td className="p-2">{exp.date}</td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => setEditing(exp)}
                  className="bg-yellow-500 text-white px-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => dispatch(removeExpense(exp.id))}
                  className="bg-red-500 text-white px-2 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
