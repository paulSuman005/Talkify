import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    isGroupChat: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    group: {
      name: {
        type: String,
        trim: true
      },
      bio: {
        type: String,
        trim: true
      }
    },

    groupAvatar: {
      public_id: { type: String },
      secure_url: {
        type: String,
        default:
          'https://res.cloudinary.com/dw4adsvox/image/upload/v1743951836/user-profile-icon-vector-avatar-600nw-2247726673_wuivaw.jpg',
      },
    },

    groupAdmins: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    lastMessage: {
      text: String,
      sender: {
        _id: mongoose.Schema.Types.ObjectId,
        username: String,
      },
      createdAt: Date,
    },
  },
  { timestamps: true }
);

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;
