import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";
import { inngest, functions } from "./config/inngest.js";

const app = express();

// Clerk middleware
app.use(clerkMiddleware()); // request.auth will be available

// Inngest route - v3 correct usage
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions,
    // signingKey: ENV.INNGEST_SIGNING_KEY || "", // required in cloud mode
    // eventKey: ENV.INNGEST_EVENT_KEY || "", // required in cloud mode
  })
);

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to Slack Backend");
});

// Start server & connect to MongoDB
const startServer = async () => {
  try {
    await connectDB();
    console.log(`Connected to MongoDB at ${ENV.MONGODB_URI}`);
    app.listen(ENV.PORT, () => {
      console.log(`Server running on port ${ENV.PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to the database", error);
    process.exit(1);
  }
};

startServer();

export default app;
