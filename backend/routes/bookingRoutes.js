import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createBooking, getBookingById, getUserBookings, updateTransaction } from '../controllers/bookingController.js';

const router = express.Router();

router.route('/').post(protect, createBooking);
router.route('/my-bookings').get(protect, getUserBookings);
router.route('/:id').get(protect, getBookingById);
router.route('/:id/pay').put(protect, updateTransaction);

export default router;