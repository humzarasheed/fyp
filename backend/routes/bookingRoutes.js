import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createBooking } from '../controllers/bookingController.js';

const router = express.Router();

router.route('/').post(protect, createBooking);

export default router;