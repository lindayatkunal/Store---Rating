import express from "express";
import { addRating, getRatings } from "../controllers/ratingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getRatings);
router.post("/", protect, addRating);

export default router;