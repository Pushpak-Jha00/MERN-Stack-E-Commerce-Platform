import {
  CreditCard,
  Wallet,
  BadgeIndianRupee,
  CircleDollarSign,
  RefreshCcw,
} from "lucide-react";

const paymentColors = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-blue-100 text-blue-700",
};

const refundColors = {
  PENDING: "bg-yellow-100 text-yellow-700",
  PROCESSING: "bg-orange-100 text-orange-700",
  COMPLETED: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
};

const OrderPaymentCard = ({ order }) => {
  const walletUsed = order.walletUsed || 0;

  const payableAmount =
    order.payableAmount ?? Math.max(order.totalPrice - walletUsed, 0);

  const paymentMethod =
    walletUsed >= order.totalPrice
      ? "Wallet"
      : walletUsed > 0
        ? `Wallet + ${order.paymentMethod}`
        : order.paymentMethod;

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
      {/* Header */}

      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-xl bg-indigo-100 p-3">
          <CreditCard size={24} className="text-indigo-600" />
        </div>

        <div>
          <h2 className="text-xl font-bold">Payment Details</h2>

          <p className="text-sm text-gray-500">Transaction Summary</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Payment Method */}

        <div className="flex justify-between">
          <span className="text-gray-500">Payment Method</span>

          <span className="font-semibold">{paymentMethod}</span>
        </div>

        {/* Payment Status */}

        <div className="flex justify-between">
          <span className="text-gray-500">Payment Status</span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              paymentColors[order.paymentStatus]
            }`}
          >
            {order.paymentStatus}
          </span>
        </div>

        {/* Refund */}

        {order.refundStatus && order.refundStatus !== "NONE" && (
          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-gray-500">
              <RefreshCcw size={16} />
              Refund
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                refundColors[order.refundStatus]
              }`}
            >
              {order.refundStatus}
            </span>
          </div>
        )}

        <hr />

        {/* Wallet */}

        {walletUsed > 0 && (
          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-gray-600">
              <Wallet size={18} />
              Wallet Used
            </span>

            <span className="font-semibold text-green-600">
              -₹{walletUsed.toFixed(2)}
            </span>
          </div>
        )}

        {/* Card */}

        {order.paymentMethod === "CARD" && payableAmount > 0 && (
          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-gray-600">
              <CreditCard size={18} />
              Card Paid
            </span>

            <span className="font-semibold">₹{payableAmount.toFixed(2)}</span>
          </div>
        )}

        {/* COD */}

        {order.paymentMethod === "COD" && payableAmount > 0 && (
          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-gray-600">
              <BadgeIndianRupee size={18} />
              Cash on Delivery
            </span>

            <span className="font-semibold">₹{payableAmount.toFixed(2)}</span>
          </div>
        )}

        <hr />

        <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-lg font-semibold">
              <CircleDollarSign size={22} />
              Order Total
            </span>

            <span className="text-3xl font-bold text-indigo-600">
              ₹{order.totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPaymentCard;
