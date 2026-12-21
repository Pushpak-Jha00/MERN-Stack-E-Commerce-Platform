import { CreditCard, Wallet, BadgeIndianRupee, RefreshCw } from "lucide-react";

const statusStyles = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  REFUNDED: "bg-blue-100 text-blue-700",
  FAILED: "bg-red-100 text-red-700",
};

const refundStyles = {
  NONE: "bg-gray-100 text-gray-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  PROCESSING: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
};

const OrderPaymentCard = ({ order }) => {
  const paymentMethod =
    order.walletUsed >= order.totalPrice
      ? "Wallet"
      : order.walletUsed > 0
        ? `Wallet + ${order.paymentMethod}`
        : order.paymentMethod;

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">Payment Information</h2>

      <div className="space-y-5">
        {/* Payment Method */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-indigo-600" />
            <span className="font-medium text-gray-600">Payment Method</span>
          </div>

          <span className="font-semibold">{paymentMethod}</span>
        </div>

        {/* Payment Status */}
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-600">Payment Status</span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyles[order.paymentStatus] || "bg-gray-100 text-gray-700"
            }`}
          >
            {order.paymentStatus}
          </span>
        </div>

        {/* Wallet Used */}
        {order.walletUsed > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet size={18} className="text-blue-600" />
              <span className="font-medium text-gray-600">Wallet Used</span>
            </div>

            <span className="font-semibold text-blue-600">
              ₹{order.walletUsed.toFixed(2)}
            </span>
          </div>
        )}

        {/* Card / UPI Amount */}
        {order.cardPaid > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BadgeIndianRupee size={18} className="text-indigo-600" />
              <span className="font-medium text-gray-600">Card / UPI Paid</span>
            </div>

            <span className="font-semibold text-indigo-600">
              ₹{order.cardPaid.toFixed(2)}
            </span>
          </div>
        )}

        {/* Refund Status */}
        {order.paymentMethod !== "COD" && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RefreshCw size={18} className="text-orange-500" />
              <span className="font-medium text-gray-600">Refund Status</span>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                refundStyles[order.refundStatus] || "bg-gray-100 text-gray-700"
              }`}
            >
              {order.refundStatus}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderPaymentCard;
