const statusClasses = {
  // ==========================
  // Return
  // ==========================
  RETURN_REQUESTED: "bg-yellow-100 text-yellow-700",
  RETURN_APPROVED: "bg-blue-100 text-blue-700",
  RETURN_COMPLETED: "bg-green-100 text-green-700",
  RETURN_REJECTED: "bg-red-100 text-red-700",

  // ==========================
  // Replacement
  // ==========================
  REPLACEMENT_REQUESTED: "bg-yellow-100 text-yellow-700",
  REPLACEMENT_APPROVED: "bg-blue-100 text-blue-700",
  REPLACEMENT_SHIPPED: "bg-purple-100 text-purple-700",
  REPLACEMENT_DELIVERED: "bg-green-100 text-green-700",
  REPLACEMENT_REJECTED: "bg-red-100 text-red-700",
};

const ReturnStatusBadge = ({ status }) => {
  const label = status
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
        statusClasses[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {label}
    </span>
  );
};

export default ReturnStatusBadge;
