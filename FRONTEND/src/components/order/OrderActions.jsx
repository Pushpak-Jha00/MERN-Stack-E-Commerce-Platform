import {
  PackageCheck,
  CreditCard,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import CancelOrderModal from "./CancelOrderModal";
import ReturnRequestModal from "./ReturnRequestModal";
import ReplacementRequestModal from "./ReplacementRequestModal";

const paymentColors = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-blue-100 text-blue-700",
};

const statusColors = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-cyan-100 text-cyan-700",
  PACKED: "bg-yellow-100 text-yellow-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  OUT_FOR_DELIVERY: "bg-indigo-100 text-indigo-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",

  RETURN_REQUESTED: "bg-orange-100 text-orange-700",
  RETURN_APPROVED: "bg-blue-100 text-blue-700",
  RETURN_COMPLETED: "bg-green-100 text-green-700",
  RETURN_REJECTED: "bg-red-100 text-red-700",

  REPLACEMENT_REQUESTED: "bg-orange-100 text-orange-700",
  REPLACEMENT_APPROVED: "bg-blue-100 text-blue-700",
  REPLACEMENT_SHIPPED: "bg-purple-100 text-purple-700",
  REPLACEMENT_DELIVERED: "bg-green-100 text-green-700",
  REPLACEMENT_REJECTED: "bg-red-100 text-red-700",
};

const OrderActions = ({ order }) => {
  const showReturn = [
    "DELIVERED",
    "RETURN_REQUESTED",
    "RETURN_APPROVED",
    "RETURN_COMPLETED",
  ].includes(order.orderStatus);

  const showReplacement = [
    "DELIVERED",
    "REPLACEMENT_REQUESTED",
    "REPLACEMENT_APPROVED",
    "REPLACEMENT_SHIPPED",
  ].includes(order.orderStatus);

  const hasActions =
    ["PLACED", "CONFIRMED"].includes(order.orderStatus) ||
    showReturn ||
    showReplacement;

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}

      <div className="bg-gradient-to-r from-black via-gray-900 to-black px-8 py-6 text-white">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="flex items-center gap-3 text-2xl font-bold">
              <ShoppingBag size={24} />
              Order Actions
            </h2>

            <p className="mt-2 text-sm text-gray-300">
              Order #{order._id}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                statusColors[order.orderStatus]
              }`}
            >
              <PackageCheck size={16} />

              {order.orderStatus.replaceAll("_", " ")}
            </span>

            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                paymentColors[order.paymentStatus]
              }`}
            >
              <CreditCard size={16} />

              {order.paymentStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}

      <div className="space-y-8 p-8">
        {/* Information */}

        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 text-blue-600" size={22} />

            <div>
              <h3 className="font-semibold text-blue-800">Order Management</h3>

              <p className="mt-2 text-sm leading-6 text-blue-700">
                Available actions depend on the current order status. Once an
                order is shipped, cancellation is no longer available. Delivered
                orders may qualify for return or replacement according to our
                return policy.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}

        {hasActions ? (
          <div className="flex flex-wrap gap-4">
            <CancelOrderModal order={order} />

            {showReturn && <ReturnRequestModal order={order} />}

            {showReplacement && <ReplacementRequestModal order={order} />}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-14 text-center">
            <PackageCheck size={60} className="mx-auto text-gray-300" />

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              No Actions Available
            </h3>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              This order has reached a stage where no further customer actions
              are available. You can still track your order or contact support
              if you need assistance.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderActions;
