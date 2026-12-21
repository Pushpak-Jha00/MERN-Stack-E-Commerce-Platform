import { useEffect } from "react";
import { BellRing, Package, RotateCcw, Wallet, Trash2 } from "lucide-react";

import useNotificationStore from "../../store/notification.store";

const NotificationIcon = ({ type }) => {
  switch (type) {
    case "ORDER":
      return <Package className="text-blue-600" size={22} />;

    case "RETURN":
      return <RotateCcw className="text-orange-600" size={22} />;

    case "REFUND":
      return <Wallet className="text-green-600" size={22} />;

    default:
      return <BellRing className="text-gray-500" size={22} />;
  }
};

const NotificationsPage = () => {
  const {
    notifications,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
  } = useNotificationStore();

  useEffect(() => {
    fetchNotifications();
  }, []);

  if (loading) {
    return <div className="py-20 text-center">Loading notifications...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Notifications</h1>

        <div className="flex gap-3">
          {notifications.some((n) => !n.isRead) && (
            <button
              onClick={markAllAsRead}
              className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-800"
            >
              Mark all as read
            </button>
          )}

          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-xl border bg-white p-12 text-center shadow-sm">
          <BellRing className="mx-auto mb-4 text-gray-400" size={50} />

          <h2 className="text-xl font-semibold">No notifications</h2>

          <p className="mt-2 text-gray-500">
            We'll notify you when something important happens.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification._id}
              onClick={() => {
                if (!notification.isRead) {
                  markAsRead(notification._id);
                }
              }}
              className={`cursor-pointer rounded-xl border p-5 shadow-sm transition hover:shadow-md ${
                !notification.isRead ? "border-blue-200 bg-blue-50" : "bg-white"
              }`}
            >
              <div className="flex gap-4">
                <NotificationIcon type={notification.type} />

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold">{notification.title}</h2>

                    {!notification.isRead && (
                      <span className="rounded-full bg-blue-600 px-2 py-1 text-xs text-white">
                        New
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-gray-600">{notification.message}</p>

                  <p className="mt-3 text-sm text-gray-400">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
