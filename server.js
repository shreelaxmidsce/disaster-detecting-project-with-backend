const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");

// Import models
const Volunteer = require("./models/Volunteer");
const Feedback = require("./models/Feedback");

const app = express();
const PORT = 5000;

// Middleware                                         
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/disasterDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ DB Connection Error:", err));

// Volunteer form route
app.post("/volunteer", async (req, res) => {
  try {
    const { name, email, location, role } = req.body;
    const volunteer = new Volunteer({ name, email, location, role });
    await volunteer.save();
    res.json({ message: "✅ Volunteer registered successfully!" });
  } catch (err) {
    res.status(500).json({ error: "❌ Error saving volunteer", details: err.message });
  }
});

// Feedback form route
app.post("/feedback", async (req, res) => {
  try {
    const { rating, suggestions } = req.body;
    const feedback = new Feedback({ rating, suggestions });
    await feedback.save();
    res.json({ message: "✅ Feedback submitted successfully!" });
  } catch (err) {
    res.status(500).json({ error: "❌ Error saving feedback", details: err.message });
  }
});

// Run server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
