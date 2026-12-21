import { Bell } from "lucide-react";

const NotificationButton = ({ count = 0, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Notifications"
      className="group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-100"
    >
      <Bell
        size={22}
        className="text-gray-700 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:text-black"
      />

      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white shadow-md">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
};

export default NotificationButton;
