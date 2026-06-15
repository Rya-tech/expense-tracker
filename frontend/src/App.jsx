import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const API = "http://localhost:5000";

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const [expenses, setExpenses] = useState([]);

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const loadExpenses = async () => {
    const res = await axios.get(`${API}/all`);
    setExpenses(res.data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const addExpense = async () => {

    if (!amount || !date) {
      alert("Fill all fields");
      return;
    }

    await axios.post(`${API}/add`, {
      amount,
      category,
      date
    });

    setAmount("");
    loadExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${API}/delete/${id}`);
    loadExpenses();
  };

  const filteredExpenses = expenses.filter((e) =>
    e.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalExpense = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((e) => Number(e.amount)))
      : 0;

  const averageExpense =
    expenses.length > 0
      ? (totalExpense / expenses.length).toFixed(2)
      : 0;

  const styles = {
    backgroundColor: darkMode ? "#1e1e1e" : "#f4f4f4",
    color: darkMode ? "white" : "black",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial"
  };

  return (
    <div style={styles}>

      <h1 style={{ textAlign: "center" }}>
        Smart Expense Tracker
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{ marginBottom: "20px" }}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "15px",
          marginBottom: "30px"
        }}
      >

        <Card title="Total Expense" value={`₹${totalExpense}`} />

        <Card
          title="Transactions"
          value={expenses.length}
        />

        <Card
          title="Highest"
          value={`₹${highestExpense}`}
        />

        <Card
          title="Average"
          value={`₹${averageExpense}`}
        />

      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          color: "black"
        }}
      >

        <h2>Add Expense</h2>

        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Education</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <button
          onClick={addExpense}
          style={{ marginLeft: "10px" }}
        >
          Add
        </button>

      </div>

      <input
        placeholder="Search Category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px"
        }}
      />

      <table
        border="1"
        cellPadding="10"
        width="100%"
        style={{
          backgroundColor: "white",
          color: "black"
        }}
      >
        <thead>
          <tr>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredExpenses.map((e) => (
            <tr key={e.id}>
              <td>₹{e.amount}</td>
              <td>{e.category}</td>
              <td>{e.date}</td>

              <td>
                <button
                  onClick={() =>
                    deleteExpense(e.id)
                  }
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

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "#4f46e5",
        color: "white",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center"
      }}
    >
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}

export default App;