import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Link } from "react-router-dom";

import useWishlistStore from "../../store/wishlist.store";
import useCartStore from "../../store/cart.store.js";

const WishlistItem = ({ item }) => {
  console.log("ITEMS-> ", item);

  const product = item.product;
  const isOutOfStock = product.stock <= 0;

  const { removeProduct } = useWishlistStore();
  const { addToCart } = useCartStore();

  const handleaddToCart = async () => {
    if (product.stock <= 0) return;

    await addToCart({
      product: product._id,
      quantity: 1,
    });
  };

  return (
    <div className="group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
      <Link to={`/product/${product.slug}`}>
        <div className="aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.images?.[0]?.url}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div>
          <Link
            to={`/product/${product.slug}`}
            className="line-clamp-2 text-lg font-semibold hover:text-blue-600"
          >
            {product.name}
          </Link>

          <p className="text-sm text-gray-500">{product.category?.name}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-green-600">
            ₹{product.price}
          </span>

          <span
            className={`text-sm font-medium ${
              product.stock > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleaddToCart}
            disabled={isOutOfStock}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-white transition ${
              isOutOfStock
                ? "cursor-not-allowed bg-gray-400"
                : "bg-black hover:bg-gray-800"
            }`}
          >
            <ShoppingCart size={18} />
            {isOutOfStock ? "Out of Stock" : "Cart"}
          </button>

          <Link
            to={`/product/${product.slug}`}
            className="rounded-lg border p-2 transition hover:bg-gray-100"
          >
            <Eye size={20} />
          </Link>

          <button
            onClick={() => removeProduct(product._id)}
            className="rounded-lg border border-red-500 p-2 text-red-500 transition hover:bg-red-500 hover:text-white"
          >
            <Heart size={20} fill="currentColor" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishlistItem;
