import mongoose from "mongoose";

export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log("MONGODB_URI not set. Skipping MongoDB connection.");
    return { connected: false, message: "MONGODB_URI not set" };
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");
  return { connected: true };
}

