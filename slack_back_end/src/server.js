import express from "express";
import dotnet from "dotenv";
import cors from "cors";
import { ENV } from "./config/env";
const app = express();

// all router
app.get("/", (req, res) => {
  res.send("Welcome to Slack Backend");
});
// mongodb
console.log(`connect mogodb at ${ENV.MONGODB_URI}`);
// app listineg
app.listen(ENV.PORT, () =>
  console.log(`server is running on port ${ENV.PORT}`)
);
