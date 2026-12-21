import useOrderStore from "../../store/order.store";

const statusFlow = {
  PLACED: "CONFIRMED",
  CONFIRMED: "PACKED",
  PACKED: "SHIPPED",
  SHIPPED: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "DELIVERED",
};

const OrderActions = ({ order }) => {
  const { loading, changeOrderStatus, refundOrder } = useOrderStore();

  const nextStatus = statusFlow[order.orderStatus];

  const canRefund =
    order.paymentMethod !== "COD" &&
    order.paymentStatus === "PAID" &&
    order.refundStatus === "PENDING";

  const canUpdateStatus = Boolean(nextStatus);

  if (!canUpdateStatus && !canRefund) {
    return null;
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-2 text-xl font-bold">Order Actions</h2>

      <p className="mb-6 text-sm text-gray-500">
        Current Status:{" "}
        <span className="font-semibold text-gray-800">
          {order.orderStatus.replaceAll("_", " ")}
        </span>
      </p>

      <div className="flex flex-wrap gap-3">
        {canUpdateStatus && (
          <button
            disabled={loading}
            onClick={() => changeOrderStatus(order._id, nextStatus)}
            className="rounded-lg bg-indigo-600 px-5 py-3 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Updating..."
              : `Mark as ${nextStatus.replaceAll("_", " ")}`}
          </button>
        )}

        {canRefund && (
          <button
            disabled={loading}
            onClick={() => refundOrder(order._id)}
            className="rounded-lg bg-red-600 px-5 py-3 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Processing..." : "Process Refund"}
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderActions;
