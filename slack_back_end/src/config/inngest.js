import { Inngest } from "inngest";
import { connectDB } from "./db.js";
import { User } from "../models/users.model.js";
import { ENV } from "./env.js"; // ✅ import your ENV loader

// Create a client to send and receive events
export const inngest = new Inngest({
  id: "slack-app", // can have hyphens
  eventKey: ENV.INGEST_EVENT_KEY, // ✅ add this
  signingKey: ENV.INGEST_SIGNING_KEY, // ✅ add this
});
console.log(ENV.INGEST_SIGNING_KEY, "injest.js");
// Sync User Function
const syncUser = inngest.createFunction(
  {
    id: "slack-app-sync-user",
    name: "Sync User",
    event: "clerk.user.created",
  },
  async ({ event, step }) => {
    await connectDB();
    const { id, email_addresses, first_name, last_name, image_url } =
      event.data;
    const newUser = {
      clerkId: id,
      email: email_addresses[0]?.email_address,
      name: `${first_name || ""} ${last_name || ""}`.trim(),
      image: image_url,
    };
    await User.create(newUser).catch((err) =>
      step.error(`Error creating user: ${err.message}`)
    );
    return newUser;
  }
);

// Delete User Function
const deleteUser = inngest.createFunction(
  {
    id: "slack-app-delete-user",
    name: "Delete User",
    event: "clerk.user.deleted",
  },
  async ({ event, step }) => {
    await connectDB();
    const { id } = event.data;
    await User.deleteOne({ clerkId: id }).catch((err) =>
      step.error(`Error deleting user: ${err.message}`)
    );
    return { clerkId: id };
  }
);

// Export functions
export const functions = [syncUser, deleteUser];
