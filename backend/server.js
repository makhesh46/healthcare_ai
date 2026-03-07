const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/healthcare_ai")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.error("MongoDB Error ❌", err));

// routes
const authRoutes = require("./routes/auth");
const aiRoutes = require("./routes/ai");
const appointmentRoutes = require("./routes/appointments");

app.use("/auth", authRoutes);
app.use("/ai", aiRoutes);
app.use("/appointments", appointmentRoutes);

// health check
app.get("/", (req, res) => {
  res.json({ status: "Healthcare AI Backend Running ✅", version: "1.0.0" });
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
