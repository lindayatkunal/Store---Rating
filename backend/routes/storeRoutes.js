import express from "express";
import {
  createStore,
  getStores,
  getOwnerDashboard,
} from "../controllers/storeController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// ✅ Admin creates store
router.post("/", protect, isAdmin, createStore);

// ✅ All roles can view (filtered internally)
router.get("/", protect, getStores);

// ✅ Owner dashboard
router.get("/owner/dashboard", protect, getOwnerDashboard);

export default router;