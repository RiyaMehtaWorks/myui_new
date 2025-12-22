import mongoose from "mongoose";
import { MONGO_URI } from "../config.js";
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDb connection succesful!`);
  } catch (error) {
    console.log(`MongoDb connection error: ${error}`);
  }
};
