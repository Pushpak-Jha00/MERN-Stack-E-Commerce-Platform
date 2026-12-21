import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  X,
  House,
  ShoppingBag,
  Heart,
  ShoppingCart,
  User,
  LogIn,
  LogOut,
  ChevronRight,
} from "lucide-react";

const MobileDrawer = ({ open, onClose, user, onLogout }) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: House,
    },
    {
      name: "Shop",
      path: "/shop",
      icon: ShoppingBag,
    },
    {
      name: "Wishlist",
      path: "/wishlist",
      icon: Heart,
    },
    {
      name: "Cart",
      path: "/cart",
      icon: ShoppingCart,
    },
  ];

  if (user) {
    navLinks.push({
      name: "Profile",
      path: "/profile",
      icon: User,
    });
  }

  return (
    <>
      {/* Overlay */}

      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-80 flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="text-xl font-bold">Menu</h2>

            <p className="text-sm text-gray-500">Welcome to Fashion Store</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* User */}

        <div className="border-b p-5">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-lg font-bold text-white">
                {user.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="font-semibold">{user.name}</h3>

                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
          ) : (
            <NavLink
              to="/login"
              onClick={onClose}
              className="flex items-center justify-between rounded-xl border p-4 transition hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <LogIn size={22} />

                <span className="font-medium">Login to your account</span>
              </div>

              <ChevronRight size={18} />
            </NavLink>
          )}
        </div>

        {/* Navigation */}

        <nav className="flex-1 overflow-y-auto p-5">
          <div className="space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-xl px-4 py-3 transition-all duration-200 ${
                      isActive
                        ? "bg-black text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon size={20} />

                    <span className="font-medium">{link.name}</span>
                  </div>

                  <ChevronRight size={18} className="opacity-50" />
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Footer */}

        <div className="border-t p-5">
          {user ? (
            <button
              onClick={() => {
                onClose();
                onLogout?.();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 font-medium text-red-600 transition hover:bg-red-100"
            >
              <LogOut size={20} />
              Logout
            </button>
          ) : (
            <NavLink
              to="/register"
              onClick={onClose}
              className="block rounded-xl bg-black py-3 text-center font-medium text-white transition hover:bg-gray-800"
            >
              Create Account
            </NavLink>
          )}

          <p className="mt-5 text-center text-xs text-gray-400">
            Fashion Store © {new Date().getFullYear()}
          </p>
        </div>
      </aside>
    </>
  );
};

export default MobileDrawer;
