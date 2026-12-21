import Notification from "../models/Notification.js";
import asyncHandler from "../utils/asyncHadler.js";

export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    recipient: req.user._id,
  }).sort({
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    notifications,
  });
});

export const markNotificationAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOne({
    _id: req.params.id,
    recipient: req.user._id,
  });

  if (!notification) {
    return res.status(404).json({
      success: false,
      message: "Notification not found.",
    });
  }

  notification.isRead = true;

  await notification.save();

  return res.status(200).json({
    success: true,
    message: "Notification marked as read.",
  });
});

export const markAllNotificationsAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany(
    {
      recipient: req.user._id,
      isRead: false,
    },
    {
      isRead: true,
    },
  );

  return res.status(200).json({
    success: true,
    message: "All notifications marked as read.",
  });
});

export const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    recipient: req.user._id,
  });

  if (!notification) {
    return res.status(404).json({
      success: false,
      message: "Notification not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Notification deleted successfully.",
  });
});

export const clearNotifications = asyncHandler(async (req, res) => {
  await Notification.deleteMany({
    recipient: req.user._id,
  });

  return res.status(200).json({
    success: true,
    message: "All notifications cleared.",
  });
});
