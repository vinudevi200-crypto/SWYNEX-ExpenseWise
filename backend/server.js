const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
app.use(express.json());

// Allow the frontend to call this API (also works if index.html is opened directly)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Serve the frontend at http://localhost:3000
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Database: data is saved in expenses.db
const db = new DatabaseSync(process.env.DB_FILE || "expenses.db");
db.exec(`CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  amount REAL NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL
)`);

// Add sample data when the database is empty (useful for the live demo)
if (db.prepare("SELECT COUNT(*) AS n FROM expenses").get().n === 0) {
  const today = new Date().toISOString().slice(0, 10);
  const add = db.prepare("INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)");
  add.run("Lunch", 120, "Food", today);
  add.run("Bus ticket", 45, "Travel", today);
  add.run("Electricity bill", 850, "Bills", today);
}

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Other"];

// Validation
function validate({ title, amount, category, date } = {}) {
  if (typeof title !== "string" || !title.trim()) return "Title is required";
  if (typeof amount !== "number" || !(amount > 0)) return "Amount must be a number above 0";
  if (!CATEGORIES.includes(category)) return "Category must be one of: " + CATEGORIES.join(", ");
  const d = new Date(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(d) || !d.toISOString().startsWith(date))
    return "Date must be a real date in YYYY-MM-DD format";
  return null;
}

const find = (id) => db.prepare("SELECT * FROM expenses WHERE id = ?").get(Number(id));

app.get("/api/expenses", (req, res) => {
  res.json(db.prepare("SELECT * FROM expenses ORDER BY date DESC").all());
});

app.get("/api/expenses/summary", (req, res) => {
  res.json(db.prepare(`SELECT substr(date, 1, 7) AS month, category, SUM(amount) AS total
    FROM expenses GROUP BY month, category ORDER BY month DESC`).all());
});

app.get("/api/expenses/:id", (req, res) => {
  const expense = find(req.params.id);
  if (!expense) return res.status(404).json({ error: "Expense not found" });
  res.json(expense);
});

app.post("/api/expenses", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  const { title, amount, category, date } = req.body;
  const result = db.prepare("INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)")
    .run(title.trim(), amount, category, date);
  res.status(201).json(find(result.lastInsertRowid));
});

app.put("/api/expenses/:id", (req, res) => {
  if (!find(req.params.id)) return res.status(404).json({ error: "Expense not found" });
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  const { title, amount, category, date } = req.body;
  db.prepare("UPDATE expenses SET title = ?, amount = ?, category = ?, date = ? WHERE id = ?")
    .run(title.trim(), amount, category, date, Number(req.params.id));
  res.json(find(req.params.id));
});

app.delete("/api/expenses/:id", (req, res) => {
  if (!find(req.params.id)) return res.status(404).json({ error: "Expense not found" });
  db.prepare("DELETE FROM expenses WHERE id = ?").run(Number(req.params.id));
  res.json({ message: "Expense deleted" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("ExpenseWise running on port " + PORT));
