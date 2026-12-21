import { ShoppingCart, Zap, ShieldCheck, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import useCartStore from "../../store/cart.store";

const ProductActions = ({ product, quantity, selectedSize, selectedColor }) => {
  const navigate = useNavigate();

  const { cart, addToCart, addingToCart } = useCartStore();

  const cartItems = cart?.items || [];

  // Check whether this exact product variation exists in cart
  const isAdded = cartItems.some((item) => {
    const itemProduct = item.product?._id || item.product;

    return (
      itemProduct?.toString() === product._id?.toString() &&
      (item.size || "") === (selectedSize || "") &&
      (item.color || "") === (selectedColor || "")
    );
  });

  // Validation
  const validateSelection = () => {
    if (product.hasSizes && !selectedSize) {
      toast.error("Please select a size.");
      return false;
    }

    return true;
  };

  // Stock
  const currentStock = product.hasSizes
    ? product.sizes.find((s) => s.size === selectedSize)?.stock || 0
    : product.stock;

  const outOfStock = currentStock <= 0;

  // Add To Cart
  const handleAddToCart = async () => {
    if (!validateSelection()) return;

    await addToCart({
      product: product._id,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
  };

  // Buy Now
  const handleBuyNow = async () => {
    if (!validateSelection()) return;

    const success = await addToCart({
      product: product._id,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });

    if (success) {
      navigate("/cart");
    }
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      {/* Stock */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Availability</p>

          <p
            className={`mt-1 font-semibold ${
              outOfStock ? "text-red-600" : "text-green-600"
            }`}
          >
            {outOfStock ? "Out of Stock" : `${currentStock} Items Available`}
          </p>
        </div>

        <ShieldCheck className="text-green-600" size={28} />
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <button
          onClick={isAdded ? () => navigate("/cart") : handleAddToCart}
          disabled={addingToCart || outOfStock}
          className={`flex h-12 w-full items-center justify-center gap-3 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:bg-gray-300 ${
            isAdded
              ? "border border-orange-500 bg-white text-orange-600 hover:bg-orange-50"
              : "border border-black bg-black text-white hover:opacity-90"
          }`}
        >
          <ShoppingCart size={20} />

          {addingToCart ? "Adding..." : isAdded ? "Go to Cart" : "Add to Cart"}
        </button>

        <button
          onClick={handleBuyNow}
          disabled={addingToCart || outOfStock}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-orange-500 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <Zap size={20} />
          Buy Now
        </button>
      </div>

      {/* Shipping */}
      <div className="mt-6 space-y-3 border-t pt-5">
        <div className="flex items-center gap-3 text-sm">
          <Truck size={18} className="text-green-600" />
          <span>Free Delivery on eligible orders</span>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <ShieldCheck size={18} className="text-blue-600" />
          <span>100% Secure Payment</span>
        </div>
      </div>

      {/* Out of Stock */}
      {outOfStock && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm font-medium text-red-600">
          This product is currently unavailable.
        </div>
      )}
    </div>
  );
};

export default ProductActions;
