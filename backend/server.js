const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let expenses = [];

app.post("/add", (req, res) => {
    expenses.push(req.body);
    res.send("Expense added");
});

app.get("/all", (req, res) => {
    res.json(expenses);
});

app.listen(5000, () => console.log("Server running on 5000"));