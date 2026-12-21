import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

import useWishlistStore from "../../store/wishlist.store";

const WishlistButton = () => {
  const { wishlist } = useWishlistStore();

  const totalItems = wishlist?.length || 0;

  return (
    <Link
      to="/wishlist"
      aria-label="Wishlist"
      className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-transparent transition-all duration-300 hover:border-gray-200 hover:bg-gray-100"
    >
      <Heart
        size={22}
        className="text-gray-700 transition-all duration-300 group-hover:scale-110 group-hover:text-red-500"
      />

      {totalItems > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-md ring-2 ring-white">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </Link>
  );
};

export default WishlistButton;
