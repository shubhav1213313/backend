const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    // Fail fast with a clear message so users know to create a .env
    throw new Error(
      "MONGO_URI is not set. Create a .env file with MONGO_URI (see .env.example)."
    );
  }

  try {
    // Mongoose v6+ no longer requires the parser options; pass the URI directly.
    await mongoose.connect(uri);
    console.log("MongoDB Atlas connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    // Re-throw so callers can decide how to handle startup failure.
    throw err;
  }
};

module.exports = connectDB;
