require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
const verifyToken = require("./middleware/authMiddleware");

// Routes
app.use("/api", authRoutes);

// Protected route
app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected route success",
    user: req.user
  });
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});