
import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI environment variable is not set");
    }
    const conn = await mongoose.connect(uri);
    return conn;
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    return null;
  }
};

export default connectDb;
