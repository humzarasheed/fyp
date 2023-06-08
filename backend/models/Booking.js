import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Service",
    },
    bookingExtras: [
      {
        extra: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: "Extra",
        },
      },
    ],
    totalPrice: {
      type: Number,
      default: 0.0,
    },
    detailingLocation: {
      type: String,
      required: true,
    //   address: { type: String, required: true },
    //   city: { type: String, required: true },
    //   postalCode: { type: String, required: true },
    //   country: { type: String, required: true },
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
