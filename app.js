const express = require("express");
const mongoose = require("mongoose");

const app = express();

// MongoDB connection
const mongoURI = "mongodb://127.0.0.1:27017/fileUploaderDB";

mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/files", require("./routes/fileRoutes"));

// Error handling
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

// Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});