const express = require("express");
const cors = require("cors");
const path = require("path");

// Load backend/.env regardless of the process working directory
require("dotenv").config({
  path: path.resolve(__dirname, ".env"),
  override: true
});

const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes); // ← MUST be before app.listen

// Test route
app.get("/", (req, res) => {
  res.send("FlipBooks Backend Running");
});

// Test DB route
app.get("/test-db", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({
      message: "MySQL connected successfully",
      result: results[0].result
    });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
