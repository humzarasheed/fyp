import express from "express";
import {
  authenticateUser,
  deleteUser,
  getUserById,
  getUsers,
  registerUser,
  updateUser,
  updateUserProfile,
  userProfile,
} from "../controllers/userController.js";
import { isAdmin, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", authenticateUser);
router
  .route("/profile")
  .get(protect, userProfile)
  .put(protect, updateUserProfile);
router.route("/").get(protect, isAdmin, getUsers);
router
  .route("/:id")
  .get(protect, isAdmin, getUserById)
  .put(protect, isAdmin, updateUser)
  .delete(protect, isAdmin, deleteUser);

export default router;
