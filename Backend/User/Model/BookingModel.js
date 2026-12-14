import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    contactNumber: {
      type: String,
      required: true,
    },

    otp: {
      type: String,
      default: null,
    },

    otpExpire: {
      type: Date,
      default: null,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    failedLoginAttempts: {
      type: Number,
      default: 0,
    },

    firstFailedLoginAt: {
      type: Date,
      default: null,
    },

    loginBlockedUntil: {
      type: Date,
      default: null,
    },

    forgotPasswordAttempts: {
      type: Number,
      default: 0,
    },

    firstForgotPasswordAt: {
      type: Date,
      default: null,
    },

    forgotPasswordBlockedUntil: {
      type: Date,
      default: null,
    },

    role: {
      type: String,
      enum: ["student", "staff", "canteen owner", "admin"],
      default: "student",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const UserModel = mongoose.models.User || mongoose.model("User", userSchema);

export default UserModel;
