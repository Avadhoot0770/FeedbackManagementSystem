require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

// ✅ CORS - works for Docker + Browser + K8s
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// ===== MYSQL CONNECTION =====
// ===== MYSQL CONNECTION =====
const db = mysql.createConnection({
  host: process.env.DB_HOST || "mysql-service",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "rootpassword",
  database: process.env.DB_NAME || "feedback_db",
});




db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection error:", err);
  } else {
    console.log("✅ Connected to MySQL database!");
  }
});

// ===== ROUTES =====
app.get("/health", (req, res) => {
  res.send("Backend is running ✅");
});

app.post("/api/reviews", (req, res) => {
  const { user_name, email, message, rating } = req.body;

  if (!user_name || !email || !message || !rating) {
    return res.status(400).json({ error: "All fields required" });
  }

  const sql =
    "INSERT INTO reviews (user_name, email, message, rating) VALUES (?, ?, ?, ?)";

  db.query(sql, [user_name, email, message, rating], (err) => {
    if (err) {
      console.error("❌ Insert error:", err);
      return res.status(500).json({ error: "DB error" });
    }
    res.status(201).json({ message: "Feedback submitted ✅" });
  });
});

app.get("/api/reviews", (req, res) => {
  db.query("SELECT * FROM reviews ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(results);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
