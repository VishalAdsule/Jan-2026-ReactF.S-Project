const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const db = require("./db/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 🔍 DB connection test
db.query("SELECT 1", (err) => {
  if (err) {
    console.error("DB test failed:", err.message);
  } else {
    console.log("DB connected successfully");
  }
});

// ✅ Health check   *****************To GET ***************
app.get("/api/health", (req, res) => {
  // res.json({ status: "Backend running" });
   const sql = "SELECT * FROM users123";

  db.query(sql, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ✅ INSERT DATA INTO reactApp.users123  ***********To Post*********
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required"
    });
  }

  const sql = "INSERT INTO users123 (name, email) VALUES (?, ?)";

  db.query(sql, [name, email], (err, result) => {
    if (err) {
      console.error("MYSQL INSERT ERROR:", err.message);
      return res.status(500).json({
        error: err.message
      });
    }
    

    // ✅ return inserted JSON body
    // res.status(201).json({
    //   id: result.insertId,
    //   name,
    //   email
    // });

     // ✅ Fetch the inserted row from DB
    const selectSql = "SELECT * FROM users123 WHERE id = ?";

    db.query(selectSql, [result.insertId], (err2, rows) => {
      if (err2) {
        return res.status(500).json({ error: err2.message });
      }

      // ✅ Return DB row as JSON
      res.status(201).json(rows[0]);
    });
  });
});

// ✅ FETCH DATA (optional but useful)
app.get("/api/users", (req, res) => {
  const sql = "SELECT * FROM users123";

  db.query(sql, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Server running on http://localhost:${PORT}`);
});