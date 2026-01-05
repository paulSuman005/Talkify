import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  chat: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    trim: true
  },
  // media: {
  //   url: String,
  //   type: {
  //     type: String,
  //     enum: ['image', 'video', 'audio', 'file'],
  //   }
  // },
  // isVoiceMessage: {
  //   type: Boolean,
  //   default: false
  // },
  media: {
    url: String,

    type: {
      type: String,
      enum: ['image', 'video', 'audio', 'file']
    },

    duration: Number,          
    waveform: {
      type: [Number],        
      default: undefined
    },
    size: Number, 
    mimeType: String
  },
  seenBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  ],
  deletedFor: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  ],
  deliveredTo: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  replyTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message'
  },
  forwardedFrom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const Message = mongoose.model('Message', messageSchema);
export default Message;
