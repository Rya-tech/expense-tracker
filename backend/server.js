const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const FILE_PATH = "./expenses.json";

// Load expenses from file
let expenses = [];

if (fs.existsSync(FILE_PATH)) {
    const data = fs.readFileSync(FILE_PATH, "utf8");

    if (data) {
        expenses = JSON.parse(data);
    }
}

// Home route
app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

// Get all expenses
app.get("/all", (req, res) => {
    res.json(expenses);
});

// Add expense
app.post("/add", (req, res) => {

    const expense = {
        id: Date.now(),
        amount: req.body.amount,
        category: req.body.category,
        date: req.body.date
    };

    expenses.push(expense);

    fs.writeFileSync(
        FILE_PATH,
        JSON.stringify(expenses, null, 2)
    );

    res.json(expense);
});

// Delete expense
app.delete("/delete/:id", (req, res) => {

    const id = Number(req.params.id);

    expenses = expenses.filter(
        expense => expense.id !== id
    );

    fs.writeFileSync(
        FILE_PATH,
        JSON.stringify(expenses, null, 2)
    );

    res.send("Expense Deleted");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});