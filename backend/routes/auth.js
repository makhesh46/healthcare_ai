const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

const SECRET = "healthcare_secret";

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // demo users
  if (email === "admin@gmail.com" && password === "admin123") {
    const token = jwt.sign({ role: "admin" }, SECRET, { expiresIn: "1h" });
    return res.json({ token, role: "admin" });
  }

  if (email === "user@gmail.com" && password === "user123") {
    const token = jwt.sign({ role: "user" }, SECRET, { expiresIn: "1h" });
    return res.json({ token, role: "user" });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

module.exports = router;
