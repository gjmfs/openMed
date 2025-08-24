import { Schema, model } from "mongoose";

const ChatData = new Schema(
  {
    user_id: {
      required: true,
      type: String,
    },
    user_msg: {
      required: true,
      type: String,
    },
    ai_response: {
      required: true,
      type: String,
    },
  },
  { timestamps: true }
);

const Chat = model("chats", ChatData);
export default Chat;
