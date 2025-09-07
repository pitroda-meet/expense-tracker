import { useDispatch } from "react-redux";
import { userLogout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLogout());
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center text-xl font-bold">
      💰 Personal Expense Tracker
      <button onClick={handleLogout} className="bg-red-500 px-3 rounded">
        Logout
      </button>
    </nav>
  );
}
