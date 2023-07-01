import Booking from "../models/Booking.js";
import asyncHandler from "express-async-handler";

const createBooking = asyncHandler(async (req, res) => {
  const {
    service,
    vehicleType,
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
        vehicleType,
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

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('user', 'name email phone').populate('service', 'name image').populate('vehicleType', 'name');
  if(booking) {
    res.json(booking);
  } else {
    res.status(404);
    throw new Error("Booking not found")
  }
});

export { createBooking, getBookingById };
