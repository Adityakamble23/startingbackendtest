import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    contactnumber: {
      type: String,
      required: true,
      trim: true,
    },
    hospitaltype: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);
export const Hospital = mongoose.model("Hospital", hospitalSchema);
