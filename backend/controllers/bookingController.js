import Booking from "../models/Booking.js";
import asyncHandler from "express-async-handler";

const createBooking = asyncHandler(async (req, res) => {
  const {
    service,
    bookingExtras,
    detailingLocation,
    dateTime,
    paymentMethod,
    servicePrice,
    extrasPrice,
    transportationFee,
    remoteLocationFee,
    totalPrice,
  } = req.body;
  if (service === undefined) {
    res.status(400);
    throw new Error("Add some service to proceed!");
  } else {
    const booking = new Booking({
        user: req.user._id,
        service,
        bookingExtras,
        detailingLocation,
        dateTime,
        paymentMethod,
        servicePrice,
        extrasPrice,
        transportationFee,
        remoteLocationFee,
        totalPrice,
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  }
});

export { createBooking };
