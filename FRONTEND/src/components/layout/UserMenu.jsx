import { useEffect, useRef, useState } from "react";
import {
  User,
  Package,
  Wallet,
  LogOut,
  ChevronDown,
  LogIn,
} from "lucide-react";
import { Link } from "react-router-dom";

const UserMenu = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!menuRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  // ======================================
  // Not Logged In
  // ======================================

  if (!user) {
    return (
      <Link
        to="/login"
        className="flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
      >
        <LogIn size={18} />
        Login
      </Link>
    );
  }

  const initials = `${user.firstName?.[0] || ""}${
    user.lastName?.[0] || ""
  }`.toUpperCase();

  return (
    <div ref={menuRef} className="relative">
      {/* Trigger */}

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-3 rounded-xl border border-gray-200 px-2 py-1.5 transition hover:border-gray-300 hover:bg-gray-50"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black font-semibold text-white">
          {initials}
        </div>

        <div className="hidden text-left lg:block">
          <p className="max-w-[130px] truncate text-sm font-semibold">
            {user.firstName} {user.lastName}
          </p>

          <p className="max-w-[130px] truncate text-xs text-gray-500">
            {user.email}
          </p>
        </div>

        <ChevronDown
          size={18}
          className={`transition duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}

      <div
        className={`absolute right-0 mt-3 w-72 origin-top-right overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-200 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        {/* Header */}

        <div className="border-b bg-gray-50 px-5 py-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-lg font-bold text-white">
              {initials}
            </div>

            <div>
              <h3 className="font-semibold">
                {user.firstName} {user.lastName}
              </h3>

              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Menu */}

        <div className="py-2">
          <Link
            to="/profile"
            onClick={closeMenu}
            className="flex items-center gap-3 px-5 py-3 transition hover:bg-gray-100"
          >
            <User size={18} />
            <span>My Profile</span>
          </Link>

          <Link
            to="/orders"
            onClick={closeMenu}
            className="flex items-center gap-3 px-5 py-3 transition hover:bg-gray-100"
          >
            <Package size={18} />
            <span>My Orders</span>
          </Link>

          <Link
            to="/wallet"
            onClick={closeMenu}
            className="flex items-center gap-3 px-5 py-3 transition hover:bg-gray-100"
          >
            <Wallet size={18} />
            <span>Wallet</span>
          </Link>
        </div>

        {/* Footer */}

        <div className="border-t p-2">
          <button
            onClick={() => {
              closeMenu();
              onLogout?.();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserMenu;
