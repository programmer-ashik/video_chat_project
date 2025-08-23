import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express"; // ✅ FIXED: express adapter
import { inngest, functions } from "./config/inngest.js";

const app = express();

app.use(clerkMiddleware()); // request.auth will be available
// console.log(inngest, "server.js");
// Inngest route
// app.use("/api/inngest", serve({ client: inngest, functions }));
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions,
    signingKey: ENV.INNGEST_SIGNING_KEY || "", // ✅ FIXED: add signingKey
    eventKey: ENV.INNGEST_EVENT_KEY || "", // ✅ FIXED: add event
  })
);
// Root route
app.get("/", (req, res) => {
  res.send("Welcome to Slack Backend");
});

// MongoDB connect log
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
