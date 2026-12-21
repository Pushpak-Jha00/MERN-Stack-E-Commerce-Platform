import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

import useCartStore from "../../store/cart.store";

const CartButton = () => {
  const { cart } = useCartStore();

  const totalItems =
    cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  return (
    <Link
      to="/cart"
      className="group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-100"
      aria-label="Shopping Cart"
    >
      <ShoppingCart
        size={22}
        className="text-gray-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-black"
      />

      {totalItems > 0 && (
        <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white shadow-md">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
