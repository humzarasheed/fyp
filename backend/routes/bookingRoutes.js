import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createBooking, getBookingById } from '../controllers/bookingController.js';

const router = express.Router();

router.route('/').post(protect, createBooking);
router.route('/:id').get(protect, getBookingById);

export default router;