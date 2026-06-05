
import mongoose from "mongoose";
import { db_name } from "../constant.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGO_URI}/${db_name}`
    );

    console.log(
      `MongoDB connected successfully: ${connectionInstance.connection.host}`
    );

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;