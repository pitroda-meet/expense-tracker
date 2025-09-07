import { useState } from "react";
import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

export default function App() {
  const [editing, setEditing] = useState(null);

  return (
    <div className="mx-auto ">
      <Navbar />
      <div className="p-4">
        <ExpenseForm editing={editing} setEditing={setEditing} />
        <Summary />
        <ExpenseList setEditing={setEditing} />
      </div>
    </div>
  );
}
