import { useSelector } from "react-redux";

export default function Summary() {
  const { expenses } = useSelector((state) => state.expenses);
  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  return (
    <div className="bg-gray-100 p-4 rounded my-4">
      <h2 className="text-lg font-bold">Summary</h2>
      <p className="text-xl font-semibold">Total: ₹{total}</p>
    </div>
  );
}
