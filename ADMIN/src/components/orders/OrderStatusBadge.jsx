const statusColors = {
  // ==========================
  // Normal Order
  // ==========================
  PLACED: "bg-blue-100 text-blue-700",

  CONFIRMED: "bg-cyan-100 text-cyan-700",

  PACKED: "bg-yellow-100 text-yellow-700",

  SHIPPED: "bg-purple-100 text-purple-700",

  OUT_FOR_DELIVERY: "bg-indigo-100 text-indigo-700",

  DELIVERED: "bg-green-100 text-green-700",

  CANCELLED: "bg-red-100 text-red-700",

  // ==========================
  // Return
  // ==========================
  RETURN_REQUESTED: "bg-orange-100 text-orange-700",

  RETURN_APPROVED: "bg-sky-100 text-sky-700",

  RETURN_COMPLETED: "bg-green-100 text-green-700",

  RETURN_REJECTED: "bg-red-100 text-red-700",

  // ==========================
  // Replacement
  // ==========================
  REPLACEMENT_REQUESTED: "bg-orange-100 text-orange-700",

  REPLACEMENT_APPROVED: "bg-sky-100 text-sky-700",

  REPLACEMENT_SHIPPED: "bg-purple-100 text-purple-700",

  REPLACEMENT_DELIVERED: "bg-green-100 text-green-700",

  REPLACEMENT_REJECTED: "bg-red-100 text-red-700",
};

const OrderStatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        statusColors[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
};

export default OrderStatusBadge;
