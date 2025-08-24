import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { functions, inngest } from "./config/inngest.js";
import { serve } from "inngest/express";

const app = express();

app.use(express.json());
app.use(clerkMiddleware()); // req.auth will be available in the request object
// inngest route
app.use("/api/inngest", serve({ client: inngest, functions }));

app.post("/api/webhooks/clerk", async (req, res) => {
  try {
    const event = req.body;
    console.log("Clerk webhook received:", event.type);

    if (event.type === "user.created") {
      await inngest.send({
        name: "clerk/user.created",
        data: event.data,
      });
    }

    if (event.type === "user.deleted") {
      await inngest.send({
        name: "clerk/user.deleted",
        data: event.data,
      });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error("Webhook error:", err);
    res.status(500).json({ error: "Webhook failed" });
  }
});
// ✅ Clerk webhook route end
app.get("/", (req, res) => {
  res.send("Hello World! 123");
});

const startServer = async () => {
  try {
    await connectDB();
    if (ENV.NODE_ENV !== "production") {
      app.listen(ENV.PORT, () => {
        console.log("Server started on port:", ENV.PORT);
      });
    }
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1); // Exit the process with a failure code
  }
};

startServer();

export default app;
