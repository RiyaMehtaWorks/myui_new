import mongoose from "mongoose";
import { MONGO_URI } from "../config.js";
export const connectDB = async () => {
  try {
    // console.log("MONGO_URI:", process.env.MONGO_URI);
    const conn = await mongoose.connect(process.env.MONGO_URI);
    // console.log(`MongoDb connection succesful: ${conn.connection.host}`);
  } catch (error) {
    console.log(`MongoDb connection error: ${error}`);
  }
};
