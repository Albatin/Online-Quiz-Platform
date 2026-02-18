const mongoose = require("mongoose");

const mongoDbConnection = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/OnlineQuizPlatformDB");
    console.log("MongoDB connected!");
  } catch (error) {
    console.log("MongoDB connection failed: ", error.message);
  }
};

module.exports = mongoDbConnection;
