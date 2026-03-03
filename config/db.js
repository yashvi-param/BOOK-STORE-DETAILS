import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI environment variable is not set");
    }

    const conn = await mongoose.connect(uri);
    console.log("✅ MongoDB Connected");
    return conn;

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    return null;
  }
};

export default connectDb;