const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Food data (temporary)
let foodList = [];

// Add food
app.post("/add-food", (req, res) => {
  const food = req.body;
  foodList.push(food);
  res.json({ message: "Food added", foodList });
});

// Get all food
app.get("/food", (req, res) => {
  res.json(foodList);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});