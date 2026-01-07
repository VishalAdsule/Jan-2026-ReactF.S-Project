const db = require("../db/db");

exports.createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required"
    });
  }

  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";

  db.query(sql, [name, email], (err, result) => {
    if (err) {
      console.error("Insert error:", err.message);
      return res.status(500).json({ error: "DB insert failed" });
    }

    // Return input JSON + generated ID
    res.status(201).json({
      id: result.insertId,
      name,
      email
    });
  });
};
