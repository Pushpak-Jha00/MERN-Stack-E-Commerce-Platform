import { Link } from "react-router-dom";
import { ShoppingBag, Truck, ShieldCheck, Trash2 } from "lucide-react";

import useCartStore from "../../store/cart.store";

const CartSummary = ({ summary }) => {
  const { clearUserCart, updatingCart } = useCartStore();

  const deliveryCharge = summary.deliveryCharge ?? 0;

  const gst = summary.gst ?? 0;

  const total = summary.total ?? summary.subTotal;

  const remainingForFreeDelivery = Math.max(
    0,
    (summary.freeDeliveryAmount ?? 999) - summary.subTotal,
  );

  return (
    <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}

      <h2 className="mb-6 text-2xl font-bold text-gray-900">Order Summary</h2>

      {/* Summary */}

      <div className="space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Total Items</span>

          <span className="font-semibold">{summary.totalItems}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-500">Subtotal</span>

          <span className="font-semibold">
            ₹{summary.subTotal.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-500">Delivery</span>

          {deliveryCharge === 0 ? (
            <span className="font-semibold text-green-600">FREE</span>
          ) : (
            <span className="font-semibold">₹{deliveryCharge}</span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-500">
            GST ({summary.gstPercentage ?? 5}%)
          </span>

          <span className="font-semibold">₹{gst}</span>
        </div>
      </div>

      <hr className="my-6" />

      {/* Total */}

      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">Total Amount</span>

        <span className="text-2xl font-bold text-indigo-600">
          ₹{total.toLocaleString()}
        </span>
      </div>

      {/* Free Delivery */}

      {deliveryCharge > 0 ? (
        <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-4">
          <div className="flex items-start gap-3">
            <Truck size={20} className="mt-0.5 text-orange-600" />

            <div>
              <p className="font-semibold text-orange-700">
                Free Delivery Available
              </p>

              <p className="mt-1 text-sm text-orange-600">
                Add products worth{" "}
                <strong>₹{remainingForFreeDelivery.toLocaleString()}</strong>{" "}
                more to get FREE delivery.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-center gap-3">
            <Truck size={20} className="text-green-600" />

            <p className="font-medium text-green-700">
              Congratulations! You have FREE delivery.
            </p>
          </div>
        </div>
      )}

      {/* Checkout */}

      <Link
        to="/checkout"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black py-4 font-semibold text-white transition hover:bg-gray-900"
      >
        <ShoppingBag size={20} />
        Proceed to Checkout
      </Link>

      {/* Clear Cart */}

      <button
        onClick={clearUserCart}
        disabled={updatingCart}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500 py-3 font-medium text-red-600 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 size={18} />

        {updatingCart ? "Clearing..." : "Clear Cart"}
      </button>

      {/* Security */}

      <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="mt-0.5 text-green-600" />

          <div>
            <p className="font-semibold text-green-700">Secure Checkout</p>

            <p className="mt-1 text-sm text-green-600">
              Your payment information is encrypted and securely processed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;
