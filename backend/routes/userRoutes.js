import express from 'express';
import { authenticateUser, deleteUser, getUsers, registerUser, updateUserProfile, userProfile } from '../controllers/userController.js';
import { isAdmin, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authenticateUser);
router.route('/profile').get(protect, userProfile).put(protect, updateUserProfile);
router.route('/').get(protect, isAdmin, getUsers);
router.route('/:id').delete(protect, isAdmin, deleteUser);

export default router;