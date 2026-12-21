import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

import OrderStatusBadge from "./OrderStatusBadge";

const paymentStatusClasses = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-blue-100 text-blue-700",
};

const OrderRow = ({ order }) => {
  return (
    <tr className="border-b transition hover:bg-gray-50">
      {/* Order Number */}
      <td className="px-4 py-4">
        <div>
          <p className="font-semibold text-gray-900">
            {order.orderNumber || order._id}
          </p>

          <p className="text-xs text-gray-500">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
      </td>

      {/* Customer */}
      <td className="px-4 py-4">
        <div>
          <p className="font-medium">
            {order.user
              ? `${order.user.firstName} ${order.user.lastName}`
              : "Deleted User"}
          </p>

          <p className="text-sm text-gray-500">{order.user?.email || "-"}</p>
        </div>
      </td>

      {/* Total */}
      <td className="px-4 py-4 font-semibold text-indigo-600">
        ₹{order.totalPrice.toFixed(2)}
      </td>

      {/* Payment Method */}
      <td className="px-4 py-4">
        {order.walletUsed >= order.totalPrice
          ? "Wallet"
          : order.walletUsed > 0
            ? `Wallet + ${order.paymentMethod}`
            : order.paymentMethod}
      </td>

      {/* Payment Status */}
      <td className="px-4 py-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            paymentStatusClasses[order.paymentStatus] ||
            "bg-gray-100 text-gray-700"
          }`}
        >
          {order.paymentStatus}
        </span>
      </td>

      {/* Order Status */}
      <td className="px-4 py-4">
        <OrderStatusBadge status={order.orderStatus} />
      </td>

      {/* Action */}
      <td className="px-4 py-4">
        <Link
          to={`/orders/${order._id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Eye size={16} />
          View
        </Link>
      </td>
    </tr>
  );
};

export default OrderRow;
