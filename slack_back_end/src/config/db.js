import mongoose from "mongoose";
import { ENV } from "./env.js";
export const connectDB = async () => {
  try {
    const connect = await mongoose.connect(ENV.MONGODB_URI);
    console.log(`MongoDB connected successfully ${connect.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // Status code 1 indicated error and status code 0 indecated success
  }
};
