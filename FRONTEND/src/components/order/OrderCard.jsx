import { Link } from "react-router-dom";
import {
  CalendarDays,
  CreditCard,
  Package,
  Truck,
  Wallet,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Tag,
} from "lucide-react";

const statusColors = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-cyan-100 text-cyan-700",
  PACKED: "bg-yellow-100 text-yellow-700",
  SHIPPED: "bg-indigo-100 text-indigo-700",
  OUT_FOR_DELIVERY: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",

  RETURN_REQUESTED: "bg-orange-100 text-orange-700",
  RETURN_APPROVED: "bg-orange-100 text-orange-700",
  RETURN_COMPLETED: "bg-green-100 text-green-700",
  RETURN_REJECTED: "bg-red-100 text-red-700",

  REPLACEMENT_REQUESTED: "bg-orange-100 text-orange-700",
  REPLACEMENT_APPROVED: "bg-blue-100 text-blue-700",
  REPLACEMENT_SHIPPED: "bg-purple-100 text-purple-700",
  REPLACEMENT_DELIVERED: "bg-green-100 text-green-700",
  REPLACEMENT_REJECTED: "bg-red-100 text-red-700",
};

const paymentColors = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-blue-100 text-blue-700",
};

const OrderCard = ({ order }) => {
  const firstItem = order.orderItems?.[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="grid gap-8 p-6 lg:grid-cols-[1fr_auto]">
        {/* Left */}

        <div className="flex gap-5">
          <img
            src={firstItem?.image}
            alt={firstItem?.name}
            className="h-28 w-28 rounded-2xl border object-cover"
          />

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold">#{order._id}</h2>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusColors[order.orderStatus]
                }`}
              >
                {order.orderStatus.replaceAll("_", " ")}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  paymentColors[order.paymentStatus]
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold">{firstItem?.name}</h3>

            <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-500">
              {firstItem?.size && <span>Size : {firstItem.size}</span>}

              {firstItem?.color && <span>Color : {firstItem.color}</span>}

              {order.orderItems.length > 1 && (
                <span>
                  +{order.orderItems.length - 1} more item
                  {order.orderItems.length > 2 ? "s" : ""}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} />

                {new Date(order.createdAt).toLocaleDateString()}
              </div>

              <div className="flex items-center gap-2">
                <Package size={16} />
                {order.orderItems.length} Item
                {order.orderItems.length > 1 ? "s" : ""}
              </div>

              <div className="flex items-center gap-2">
                <CreditCard size={16} />

                {order.walletUsed > 0
                  ? `Wallet + ${order.paymentMethod}`
                  : order.paymentMethod}
              </div>
            </div>

            {order.shippingAddress && (
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={16} />
                Deliver to{" "}
                <strong>
                  {order.shippingAddress.city}, {order.shippingAddress.state}
                </strong>
              </div>
            )}

            {order.orderStatus === "DELIVERED" && order.deliveredAt && (
              <div className="mt-3 flex items-center gap-2 text-sm font-medium text-green-600">
                <Truck size={16} />
                Delivered on {new Date(order.deliveredAt).toLocaleDateString()}
              </div>
            )}

            {order.coupon && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                <Tag size={16} />
                Coupon : {order.coupon}
              </div>
            )}
          </div>
        </div>

        {/* Right */}

        <div className="flex min-w-[270px] flex-col rounded-2xl bg-gray-50 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Payment Summary
          </h3>

          <h2 className="mt-2 text-4xl font-bold text-indigo-600">
            ₹{order.totalPrice.toFixed(2)}
          </h2>

          <div className="mt-6 space-y-3 text-sm">
            {order.walletUsed > 0 && (
              <div className="flex justify-between">
                <span className="flex items-center gap-2 text-gray-500">
                  <Wallet size={16} />
                  Wallet
                </span>

                <span className="font-semibold text-green-600">
                  -₹{order.walletUsed.toFixed(2)}
                </span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-gray-500">{order.paymentMethod}</span>

              <span className="font-semibold">
                ₹
                {(
                  order.payableAmount ??
                  order.totalPrice - (order.walletUsed || 0)
                ).toFixed(2)}
              </span>
            </div>

            <hr />

            <div className="flex justify-between font-semibold">
              <span>Total Paid</span>

              <span>₹{order.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {order.paymentStatus === "REFUNDED" && (
            <div className="mt-5 rounded-xl bg-blue-100 p-3 text-sm font-medium text-blue-700">
              Refund Completed
            </div>
          )}

          <Link
            to={`/orders/${order._id}`}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            View Details
            <ArrowRight size={18} />
          </Link>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500">
            <CheckCircle2 size={16} className="text-green-600" />
            Secure Order
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
