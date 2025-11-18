import express from "express";
import cors from "cors";
import { PORT } from "./config.js";
import { connectDB } from "./lib/db.js";

const app = express();
//middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).send({ msg: "This is the server" });
});

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running at port ${PORT}`);
});
