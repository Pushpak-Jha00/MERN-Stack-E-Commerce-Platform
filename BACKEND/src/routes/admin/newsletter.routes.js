import express from "express";

import {
  getSubscribers,
  deleteSubscriber,
} from "../../controllers/newsletter.controller.js";

import protect from "../../middleware/auth.middleware.js";
import isAdmin from "../../middleware/admin.middleware.js";

const router = express.Router();

// ======================================
// Get All Subscribers
// ======================================

router.get("/", protect, isAdmin, getSubscribers);

// ======================================
// Delete Subscriber
// ======================================

router.delete("/:id", protect, isAdmin, deleteSubscriber);

export default router;
