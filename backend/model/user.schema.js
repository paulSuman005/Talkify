import { Schema, model } from "mongoose";
import bcrypt from 'bcrypt';
import JWT from 'jsonwebtoken';
import crypto from 'crypto';

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, 'name should be required'],
    minLength: [5, 'name should be at least 3 characters'],
    maxLength: [30, 'name should be less than 30 characters'],
    trim: true
  },
  username: {
    type: String,
    unique: true,
    sparse: true,
    minLength: [5, 'username should be at least 5 characters'],
    maxLength: [30, 'username should be less than 30 characters'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'email is required'],
    unique: true,
    trim: true,
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Please fill in a valid email address'
    ]
  },
  password: {
    type: String,
    required: [true, 'password is required'],
    minLength: [6, 'password must be at least 6 characters'],
    select: false
  },
  bio: {
    type: String,
    default: "hey!, I am a talkify user"
  },
  avatar: {
    public_id: {
      type: String,
      default: "default_avatar"
    },
    secure_url: {
      type: String,
      default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    }
  },
  contacts: [
    {
      type: Schema.Types.ObjectId,
      ref: "User"
    }
  ],
  requestedFriend: [
    {
      type: Schema.Types.ObjectId,
      ref: "User"
    }
  ],
  lastSeen: {
    type: Date,
    default: null,
  },
  blockedUsers: [
    {
      type: Schema.Types.ObjectId,
      ref: "User"
    }
  ],
  isVerified: {
    type: Boolean,
    default: false
  },
  isProfileComplete: {
    type: Boolean,
    default: false
  },
  emailVerificationOTP: String,
  emailVerificationExpiry: Date,
  forgetPasswordToken: String,
  forgetPasswordExpiry: Date
}, {
  timestamps: true
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  this.password = await bcrypt.hash(this.password, 10);
})

userSchema.methods = {
  generateJWTToken: async function () {
    return JWT.sign(
      { id: this._id, email: this.email, username: this.username },
      process.env.JWT_SECRET,

      {
        expiresIn: process.env.JWT_EXPIRY
      }
    )
  },

  comparePassword: async function (password) {
    return await bcrypt.compare(password, this.password);
  },

  generatePasswordResetToken: async function () {
    const resetToken = crypto.randomBytes(20).toString('hex');

    this.forgetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    this.forgetPasswordExpiry = Date.now() + 15 * 60 * 1000;

    return resetToken;
  }
}

const User = model('User', userSchema);
export default User;
