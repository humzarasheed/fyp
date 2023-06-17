import express from 'express';
import { authenticateUser, registerUser, updateUserProfile, userProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authenticateUser);
router.route('/profile').get(protect, userProfile).put(protect, updateUserProfile);

export default router;