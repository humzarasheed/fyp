import mongoose from "mongoose";

const extraSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

const Extra = mongoose.model("Extra", extraSchema);

export default Extra;
