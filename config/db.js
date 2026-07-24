import mongoose from "mongoose";

const connectDB = async () => {
  try {
   await mongoose.connect(process.env.MONGO_URI);

console.log("Connected to:", mongoose.connection.name);
  } catch (err) {
    console.log("Error in DB connection:", err.message);
    process.exit(1);
  }
};

export default connectDB;