const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("DB Connected");
  } catch (err) {
    console.log("DB Connection error", err);
    process.exit(1)
  }
}

module.exports = connectDB;
