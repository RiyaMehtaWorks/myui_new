import express from "express";
import mongoose from "mongoose";
import { PORT, MONGO_URI } from "./config.js";

const app = express();

app.get("/", (req, res) => {
  return res.status(200).send("This is the server");
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("error while connecting to db: ", error);
  });
