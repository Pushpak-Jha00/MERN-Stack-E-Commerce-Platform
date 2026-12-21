import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearNotifications,
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/", protect, getNotifications);

router.patch("/:id/read", protect, markNotificationAsRead);

router.patch("/read-all", protect, markAllNotificationsAsRead);

router.delete("/:id", protect, deleteNotification);

router.delete("/", protect, clearNotifications);

export default router;
