import { useState } from "react";
import axios from "axios";

function App() {
  const [amount, setAmount] = useState("");

  const addExpense = async () => {
    await axios.post("http://localhost:5000/add", {
      amount,
      category: "Food"
    });
    alert("Added!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Smart Expense Tracker</h1>

      <input
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>
    </div>
  );
}

export default App;
