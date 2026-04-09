import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    title: {
      type: String,
      trim: true,
      default: "New Chat",
    },
  },
  { timestamps: true },
);

const chatModel = mongoose.model("Chats", chatSchema);

export default chatModel;