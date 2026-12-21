import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import useNotificationStore from "../../store/notification.store";
import NotificationDropdown from "./NotificationDropdown";

const NotificationBell = () => {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  const { unreadCount, fetchNotifications } = useNotificationStore();

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);

    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      {/* Bell */}

      <motion.button
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={() => setOpen((prev) => !prev)}
        className="relative rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition hover:border-black hover:shadow-lg"
      >
        <motion.div
          animate={
            unreadCount > 0
              ? {
                  rotate: [0, -12, 12, -8, 8, 0],
                }
              : {}
          }
          transition={{
            duration: 0.8,
            repeat: unreadCount > 0 ? Infinity : 0,
            repeatDelay: 4,
          }}
        >
          <Bell size={22} className="text-gray-700" />
        </motion.div>

        {/* Badge */}

        {unreadCount > 0 && (
          <>
            <span className="absolute -right-1 -top-1 flex h-6 min-w-[24px] items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white shadow-lg">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>

            {/* Pulse */}

            <span className="absolute -right-1 -top-1 h-6 w-6 animate-ping rounded-full bg-red-500 opacity-30" />
          </>
        )}
      </motion.button>

      {/* Dropdown */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 10,
              scale: 0.96,
            }}
            transition={{
              duration: 0.2,
            }}
            className="absolute right-0 top-16 z-50"
          >
            <NotificationDropdown />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
