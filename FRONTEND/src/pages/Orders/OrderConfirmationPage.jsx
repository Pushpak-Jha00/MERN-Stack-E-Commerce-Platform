import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
  CreditCard,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

const OrderConfirmationPage = () => {
  const navigate = useNavigate();

  const { state } = useLocation();

  const order = state?.order;

  if (!order) {
    return <Navigate to="/orders" replace />;
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-xl">
        {/* Success Header */}

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-8 py-10 text-center text-white">
          <CheckCircle2 className="mx-auto mb-4" size={80} />

          <h1 className="text-4xl font-bold">Order Confirmed!</h1>

          <p className="mt-3 text-green-100">
            Thank you for shopping with us. Your order has been placed
            successfully.
          </p>
        </div>

        {/* Order Information */}

        <div className="space-y-6 p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border p-5">
              <p className="text-sm text-gray-500">Order Number</p>

              <p className="mt-1 text-lg font-bold">{order.orderNumber}</p>
            </div>

            <div className="rounded-xl border p-5">
              <p className="text-sm text-gray-500">Total Amount</p>

              <p className="mt-1 text-2xl font-bold text-indigo-600">
                ₹{order.totalPrice.toFixed(2)}
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <div className="flex items-center gap-2">
                <CreditCard size={18} className="text-indigo-600" />

                <span className="text-sm text-gray-500">Payment Method</span>
              </div>

              <p className="mt-2 font-semibold">{order.paymentMethod}</p>
            </div>

            <div className="rounded-xl border p-5">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-indigo-600" />

                <span className="text-sm text-gray-500">
                  Estimated Delivery
                </span>
              </div>

              <p className="mt-2 font-semibold">
                {order.estimatedDeliveryDate
                  ? new Date(order.estimatedDeliveryDate).toLocaleDateString()
                  : "Will be updated soon"}
              </p>
            </div>
          </div>

          {/* Message */}

          <div className="rounded-xl bg-indigo-50 p-5">
            <p className="text-indigo-700">
              We've received your order and are preparing it for shipment.
              You'll receive updates as your order progresses.
            </p>
          </div>

          {/* Actions */}

          <div className="flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => navigate(`/orders/${order._id}`)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700"
            >
              <ShoppingBag size={20} />
              View Order
            </button>

            <button
              onClick={() => navigate("/products")}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border px-6 py-3 transition hover:bg-gray-50"
            >
              Continue Shopping
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderConfirmationPage;
