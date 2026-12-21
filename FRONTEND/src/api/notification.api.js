import api from "./axios";

// Get all notifications
export const getNotifications = () => api.get("/notifications");

// Mark a notification as read
export const markNotificationAsRead = (id) =>
  api.patch(`/notifications/${id}/read`);

// Mark all notifications as read
export const markAllNotificationsAsRead = () =>
  api.patch("/notifications/read-all");

export const deleteNotification = (id) =>
  api.delete(`/notifications/${id}`);

export const clearNotifications = () => api.delete("/notifications");
