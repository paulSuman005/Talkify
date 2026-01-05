import { Schema, model } from "mongoose";

const notificationSchema = new Schema(
  {
    receiver: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    type: {
      type: String,
      enum: [
        "FRIEND_REQUEST",
        "FRIEND_REQUEST_ACCEPTED",
        "GROUP_INVITE",
        "GROUP_JOINED",
        "GROUP_REMOVED",
        "MESSAGE_MENTION",
        "SYSTEM",
      ],
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    group: {
      type: Schema.Types.ObjectId,
      ref: "Group",
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Notification = model('Notification', notificationSchema);
export default Notification;
