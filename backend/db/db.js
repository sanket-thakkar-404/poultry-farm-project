const mongoose = require('mongoose');


const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/PoultryFarm");
    console.log("✅ MongoDB Connected");
     console.log("Connection State:", mongoose.connection.readyState); 
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  }
}

module.exports = connectDB;