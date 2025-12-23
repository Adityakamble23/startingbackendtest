import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    work_hospital: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
        required: true,
      },
    ],
    contactnumber: {
      type: Number,
      required: true,
      trim: true,
    },
    specialization: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      trim: true,
    },
    adress: {
      type: mongoose.Schema.Type.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);
export const Doctor = mongoose.model("Doctor", doctorSchema);
