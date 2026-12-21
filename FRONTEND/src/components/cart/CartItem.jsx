import { Minus, Plus, Trash2, Tag } from "lucide-react";

import useCartStore from "../../store/cart.store";

const CartItem = ({ item }) => {
  const { updateItemQuantity, removeItem, updatingCart } = useCartStore();

  const availableStock = item.product.hasSizes
    ? item.product.sizes.find((size) => size.size === item.size)?.stock || 0
    : item.product.stock;

  const increaseQuantity = () => {
    if (item.quantity >= availableStock) return;

    updateItemQuantity({
      product: item.product._id,
      quantity: item.quantity + 1,
      size: item.size,
      color: item.color,
    });
  };

  const decreaseQuantity = () => {
    if (item.quantity === 1) return;

    updateItemQuantity({
      product: item.product._id,
      quantity: item.quantity - 1,
      size: item.size,
      color: item.color,
    });
  };

  const handleRemove = () => {
    removeItem({
      product: item.product._id,
      size: item.size,
      color: item.color,
    });
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-6 md:flex-row">
        {/* Image */}

        <img
          src={item.product.images?.[0]?.url}
          alt={item.product.name}
          className="h-36 w-36 rounded-xl border object-cover"
        />

        {/* Product Info */}

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {item.product.brand?.name}
                </p>

                <h2 className="mt-1 text-xl font-semibold">
                  {item.product.name}
                </h2>
              </div>

              <button
                onClick={handleRemove}
                className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.size && (
                <span className="rounded-lg bg-gray-100 px-3 py-1 text-sm">
                  Size: <strong>{item.size}</strong>
                </span>
              )}

              {item.color && (
                <span className="rounded-lg bg-gray-100 px-3 py-1 text-sm">
                  Color: <strong>{item.color}</strong>
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-2xl font-bold">₹{item.product.price}</span>

              {item.product.mrp > item.product.price && (
                <>
                  <span className="text-gray-400 line-through">
                    ₹{item.product.mrp}
                  </span>

                  <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                    {item.product.discount}% OFF
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
              <Tag size={15} />

              {availableStock > 0
                ? `${availableStock} items available`
                : "Out of Stock"}
            </div>
          </div>

          {/* Bottom */}

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Quantity */}

            <div className="flex items-center overflow-hidden rounded-xl border">
              <button
                onClick={decreaseQuantity}
                disabled={item.quantity === 1 || updatingCart}
                className="border-r p-3 transition hover:bg-gray-100 disabled:opacity-40"
              >
                <Minus size={16} />
              </button>

              <span className="w-14 text-center font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={increaseQuantity}
                disabled={updatingCart || item.quantity >= availableStock}
                className="border-l p-3 transition hover:bg-gray-100 disabled:opacity-40"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Total */}

            <div className="text-right">
              <p className="text-sm text-gray-500">Total</p>

              <p className="text-2xl font-bold">
                ₹{(item.product.price * item.quantity).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
