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
    vehicleType: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "VehicleType",
    },
    bookingExtras: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        extra: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: "Extra",
        },
      },
    ],
    servicePrice: {
      type: Number,
      default: 0.0,
    },
    extrasPrice: {
      type: Number,
      default: 0.0,
    },
    transportationFee: {
      type: Number,
      default: 0.0,
    },
    remoteLocationFee: {
      type: Number,
      default: 0.0,
    },
    totalPrice: {
      type: Number,
      default: 0.0,
    },
    detailingLocation: {
      location: { type: String, required: true },
      address_1: { type: String, required: false },
      address_2: { type: String, required: false },
      city: { type: String, required: false },
      postal_code: { type: String, required: false },
      latitude: { type: String, required: false },
      longitude: { type: String, required: false },
    },
    dateTime: {
      type: String,
      required: true,
    },
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Transaction",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
