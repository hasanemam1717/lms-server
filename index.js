import express from "express";
import dotenv from "dotenv";
const port = process.env.PORT;
const app = express();
dotenv.config();

app.get("/", (req, res) => {
  res.send("Hello from server.");
});

app.listen(port, () => {
  console.log("Server started");
});
