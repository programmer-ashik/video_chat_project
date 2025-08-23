import { Inngest } from "inngest";
import { connectDB } from "./db.js";
import { User } from "../models/users.model.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "slack_app" });
const syncUser = inngest.createFunction(
  { id: "sync_user", name: "Sync User", event: "clerk/user.created" },
  async ({ event, step }) => {
    // Log the event data
    await connectDB();
    const { id, email_addresses, first_name, last_name, image_url } =
      event.data;
    const newUser = {
      clerkId: id,
      email: email_addresses[0].email_address,
      name: `${first_name || ""} ${last_name || ""}`,
      image: image_url,
    };
    await User.create(newUser).catch((err) => {
      step.error(`Error creating user: ${err.message}`);
    });
    return newUser;
    //   todo more thigs like update user, delete user, etc.
  }
);
const deleteUser = inngest.createFunction(
  {
    id: "delete_user",
    name: "Delete User",
    event: "clerk/user.deleted",
  },
  async ({ event, step }) => {
    // Log the event data
    await connectDB();
    const { id } = event.data;
    await User.deleteOne({ clerkId: id }).catch((err) => {
      step.error(`Error deleting user: ${err.message}`);
    });
    return { clerkId: id };
  }
);

// Create an empty array where we'll export future Inngest functions
export const functions = [syncUser, deleteUser];
