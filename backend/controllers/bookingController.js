import Booking from "../models/Booking.js";
import asyncHandler from "express-async-handler";
import Transaction from "../models/Transaction.js";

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
    const transaction = new Transaction({
      paymentMethod,
      totalAmount: totalPrice
    });

    const createdTransaction = await transaction.save();

    const booking = new Booking({
        user: req.user._id,
        service,
        vehicleType,
        bookingExtras,
        detailingLocation,
        dateTime,
        servicePrice,
        extrasPrice,
        transportationFee,
        remoteLocationFee,
        totalPrice,
        transaction: createdTransaction._id,
    });

    const createdBooking = await booking.save();

    res.status(201).json(createdBooking);
  }
});

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('user', 'name email phone').populate('service', 'name image').populate('vehicleType', 'name').populate('transaction', 'paymentMethod isPaid');
  if(booking) {
    res.json(booking);
  } else {
    res.status(404);
    throw new Error("Booking not found")
  }
});

const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('service', 'name').populate('transaction', 'isPaid');
  res.json(bookings);
});

const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if(transaction) {
    transaction.isPaid = true;
    transaction.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.email_address
    };

    const updatedTransaction = await transaction.save();
    res.json(updatedTransaction)
  } else {
    res.status(404);
    throw new Error("Transaction not found")
  }
});

export { createBooking, getBookingById, getUserBookings, updateTransaction };
