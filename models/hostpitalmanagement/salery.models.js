import mongoose from "mongoose";

const salerySchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
      required: true,
    },
    doctorid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
  },
  { timestamps: true }
);

export const Salery = mongoose.model("Salery", salerySchema);
