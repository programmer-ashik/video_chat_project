import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/astro";
import { inngest, functions } from "./config/inngest.js";
const app = express();

app.use(clerkMiddleware()); //request object will have a "auth" property
// all router
app.use("/api/inngest", serve({ client: inngest, functions })); //inngest routes
app.get("/", (req, res) => {
  res.send("Welcome to Slack Backend");
});
// mongodb
console.log(`connect mogodb at ${ENV.MONGODB_URI}`);
// app listineg

const startServer = async () => {
  try {
    await connectDB();
    app.listen(ENV.PORT, () => {
      console.log(`Server is running on port ${ENV.PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to the database", error);
    process.exit(1);
  }
};
startServer();
export default app;
