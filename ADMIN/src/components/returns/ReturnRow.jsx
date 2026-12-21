import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

import ReturnStatusBadge from "./ReturnStatusBadge";
import ReturnActionButtons from "./ReturnActionButtons";

const ReturnRow = ({ order, onAction }) => {
  const isReplacement = order.orderStatus.startsWith("REPLACEMENT");

  return (
    <tr className="border-b transition hover:bg-gray-50">
      {/* Order ID */}
      <td className="px-4 py-3 font-mono text-xs text-gray-700">{order._id}</td>

      {/* Customer */}
      <td className="px-4 py-3">
        {order.user ? `${order.user.firstName} ${order.user.lastName}` : "N/A"}
      </td>

      {/* Type */}
      <td className="px-4 py-3">{isReplacement ? "Replacement" : "Return"}</td>

      {/* Status */}
      <td className="px-4 py-3">
        <ReturnStatusBadge status={order.orderStatus} />
      </td>

      {/* Request Date */}
      <td className="px-4 py-3">
        {order.returnRequestedAt
          ? new Date(order.returnRequestedAt).toLocaleDateString()
          : order.replacementRequestedAt
            ? new Date(order.replacementRequestedAt).toLocaleDateString()
            : "-"}
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Link
            to={`/returns/${order._id}`}
            className="rounded bg-slate-600 p-2 text-white transition hover:bg-slate-700"
            title="View Details"
          >
            <Eye size={18} />
          </Link>

          <ReturnActionButtons order={order} onAction={onAction} />
        </div>
      </td>
    </tr>
  );
};

export default ReturnRow;
