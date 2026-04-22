import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getUsers } from "../controllers/userController.js"; // ✅ ADD THIS

const router = express.Router();

// ✅ Get logged-in user profile
router.get("/profile", protect, (req, res) => {
  const { password, ...userData } = req.user.toJSON();

  res.json({
    message: "Profile fetched successfully",
    user: userData,
  });
});

// ✅ Get users (used for owner dropdown)
router.get("/users", protect, getUsers); // ✅ ADD THIS

export default router;