import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import CartButton from "./CartButton";
import WishlistButton from "./WishlistButton";
import UserMenu from "./UserMenu";
import MobileMenu from "./MobileMenu";
import MobileDrawer from "./MobileDrawer";
import NotificationBell from "../notification/NotificationBell";

import useAuthStore from "../../store/auth.store";
import useWishlistStore from "../../store/wishlist.store";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { user, logout } = useAuthStore();
  const { fetchWishlist } = useWishlistStore();

  // ======================================
  // Navbar Scroll Effect
  // ======================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ======================================
  // Load Wishlist
  // ======================================

  useEffect(() => {
    if (!user) return;

    fetchWishlist();
  }, [user]);

  const navLinkClass = ({ isActive }) =>
    `relative px-1 py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "text-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-black"
        : "text-gray-600 hover:text-black"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-gray-200 bg-white/90 shadow-lg backdrop-blur-xl"
            : "border-b border-transparent bg-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
          {/* Left */}

          <div className="flex items-center gap-10">
            <Logo />

            <nav className="hidden items-center gap-8 lg:flex">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>

              <NavLink to="/shop" className={navLinkClass}>
                Shop
              </NavLink>
            </nav>
          </div>

          {/* Search */}

          <div className="mx-10 hidden max-w-xl flex-1 lg:block">
            <SearchBar />
          </div>

          {/* Desktop Actions */}

          <div className="hidden items-center gap-2 lg:flex">
            <WishlistButton />

            <CartButton />

            <NotificationBell />

            <UserMenu user={user} onLogout={logout} />
          </div>

          {/* Mobile Actions */}

          <div className="flex items-center gap-2 lg:hidden">
            <CartButton />

            <MobileMenu onClick={() => setMobileOpen(true)} />
          </div>
        </div>

        {/* Mobile Search */}

        <div className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden">
          <SearchBar />
        </div>
      </header>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        user={user}
        onLogout={logout}
      />
    </>
  );
};

export default Navbar;
