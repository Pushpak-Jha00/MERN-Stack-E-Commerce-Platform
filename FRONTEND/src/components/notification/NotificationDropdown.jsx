import { Link } from "react-router-dom";
import { BellRing, Trash2, CheckCheck, Trash, ArrowRight } from "lucide-react";

import useNotificationStore from "../../store/notification.store";

const NotificationDropdown = () => {
  const {
    notifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
  } = useNotificationStore();

  const latestNotifications = notifications.slice(0, 5);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="absolute right-0 z-50 mt-4 w-[420px] overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl">
      {/* Header */}

      <div className="flex items-center justify-between border-b bg-gradient-to-r from-black to-gray-900 px-6 py-5">
        <div>
          <h2 className="text-lg font-bold text-white">Notifications</h2>

          <p className="mt-1 text-sm text-gray-300">
            {unreadCount} unread notification
            {unreadCount !== 1 && "s"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white hover:text-black"
              title="Mark all as read"
            >
              <CheckCheck size={18} />
            </button>
          )}

          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="rounded-lg bg-red-500/20 p-2 text-red-200 transition hover:bg-red-500 hover:text-white"
              title="Clear all"
            >
              <Trash size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Empty */}

      {latestNotifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-8 py-14">
          <div className="rounded-full bg-gray-100 p-5">
            <BellRing size={42} className="text-gray-400" />
          </div>

          <h3 className="mt-5 text-lg font-semibold">No Notifications</h3>

          <p className="mt-2 text-center text-sm text-gray-500">
            You're all caught up. New updates will appear here.
          </p>
        </div>
      ) : (
        <div className="max-h-[420px] overflow-y-auto">
          {latestNotifications.map((notification) => (
            <div
              key={notification._id}
              onClick={() => {
                if (!notification.isRead) {
                  markAsRead(notification._id);
                }
              }}
              className={`group cursor-pointer border-b px-6 py-5 transition-all duration-200 hover:bg-gray-50 ${
                !notification.isRead ? "bg-blue-50/70" : ""
              }`}
            >
              <div className="flex gap-4">
                {/* Unread Dot */}

                <div className="mt-2">
                  {!notification.isRead ? (
                    <span className="block h-3 w-3 rounded-full bg-blue-600" />
                  ) : (
                    <span className="block h-3 w-3 rounded-full bg-gray-300" />
                  )}
                </div>

                {/* Content */}

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900">
                      {notification.title}
                    </h3>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification._id);
                      }}
                      className="rounded-lg p-2 text-gray-400 opacity-0 transition hover:bg-red-100 hover:text-red-600 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {notification.message}
                  </p>

                  <p className="mt-3 text-xs font-medium text-gray-400">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}

      <div className="border-t bg-gray-50 px-6 py-4">
        <Link
          to="/notifications"
          className="group flex items-center justify-center gap-2 font-semibold text-black transition hover:text-gray-700"
        >
          View All Notifications
          <ArrowRight
            size={18}
            className="transition group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
