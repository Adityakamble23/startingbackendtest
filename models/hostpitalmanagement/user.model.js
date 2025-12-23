import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    fullname: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["admin", "doctor", "nurse", "staff", "patient"],
    },
    adress: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);
export const User = mongoose.model("User", userSchema);
