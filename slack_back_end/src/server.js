import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
const app = express();

// all router
app.get("/", (req, res) => {
  res.send("Welcome to Slack Backend");
});
// mongodb
console.log(`connect mogodb at ${ENV.MONGODB_URI}`);
// app listineg
app.listen(ENV.PORT, () => {
  console.log(`Server is running on port ${ENV.PORT}`);
  connectDB();
});
