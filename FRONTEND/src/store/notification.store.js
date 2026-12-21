import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearNotifications,
} from "../api/notification.api";

const useNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,
  loading: false,

  fetchNotifications: async () => {
    try {
      set({ loading: true });

      const { data } = await getNotifications();

      set({
        notifications: data.notifications,
        unreadCount: data.notifications.filter(
          (notification) => !notification.isRead,
        ).length,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch notifications.",
      );
    } finally {
      set({ loading: false });
    }
  },

  markAsRead: async (id) => {
    try {
      await markNotificationAsRead(id);

      set((state) => ({
        notifications: state.notifications.map((notification) =>
          notification._id === id
            ? {
                ...notification,
                isRead: true,
              }
            : notification,
        ),

        unreadCount: Math.max(state.unreadCount - 1, 0),
      }));
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to mark notification as read.",
      );
    }
  },

  markAllAsRead: async () => {
    try {
      await markAllNotificationsAsRead();

      set((state) => ({
        notifications: state.notifications.map((notification) => ({
          ...notification,
          isRead: true,
        })),

        unreadCount: 0,
      }));
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to mark all notifications as read.",
      );
    }
  },

  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],

      unreadCount: state.unreadCount + 1,
    })),

  clearNotifications: () =>
    set({
      notifications: [],
      unreadCount: 0,
    }),

  connectNotificationSocket: (socket) => {
    if (!socket) return;

    socket.off("new-notification");

    socket.on("new-notification", (notification) => {
      set((state) => ({
        notifications: [notification, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      }));
    });
  },

  disconnectNotificationSocket: (socket) => {
    if (!socket) return;

    socket.off("new-notification");
  },

  deleteNotification: async (id) => {
    try {
      const { data } = await deleteNotification(id);

      toast.success(data.message);

      set((state) => {
        const notification = state.notifications.find((n) => n._id === id);

        return {
          notifications: state.notifications.filter((n) => n._id !== id),

          unreadCount:
            notification && !notification.isRead
              ? Math.max(state.unreadCount - 1, 0)
              : state.unreadCount,
        };
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete notification.",
      );
    }
  },

  clearAllNotifications: async () => {
    try {
      const { data } = await clearNotifications();

      toast.success(data.message);

      set({
        notifications: [],
        unreadCount: 0,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to clear notifications.",
      );
    }
  },
}));

export default useNotificationStore;
