import { Check, CheckCheck, Truck, X } from "lucide-react";

const ReturnActionButtons = ({ order, onAction }) => {
  const { orderStatus, replacementSize } = order;

  const handleAction = (action, message) => {
    if (window.confirm(message)) {
      onAction(order._id, action);
    }
  };

  return (
    <div className="space-y-4">
      {/* ======================================
          Replacement Size
      ====================================== */}
      {replacementSize && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
          <p className="text-sm text-gray-600">Customer requested size</p>

          <p className="mt-1 text-lg font-semibold text-blue-700">
            {replacementSize}
          </p>
        </div>
      )}

      {/* ======================================
          Action Buttons
      ====================================== */}
      <div className="flex flex-wrap gap-3">
        {/* ======================================
            RETURN REQUESTED
        ====================================== */}
        {orderStatus === "RETURN_REQUESTED" && (
          <>
            <button
              onClick={() =>
                handleAction("APPROVE_RETURN", "Approve this return request?")
              }
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
            >
              <Check size={18} />
              Approve
            </button>

            <button
              onClick={() =>
                handleAction("REJECT_RETURN", "Reject this return request?")
              }
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
            >
              <X size={18} />
              Reject
            </button>
          </>
        )}

        {/* ======================================
            RETURN APPROVED
        ====================================== */}
        {orderStatus === "RETURN_APPROVED" && (
          <button
            onClick={() =>
              handleAction(
                "COMPLETE_RETURN",
                "Complete this return and refund the customer?",
              )
            }
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
          >
            <CheckCheck size={18} />
            Complete Return
          </button>
        )}

        {/* ======================================
            REPLACEMENT REQUESTED
        ====================================== */}
        {orderStatus === "REPLACEMENT_REQUESTED" && (
          <>
            <button
              onClick={() =>
                handleAction(
                  "APPROVE_REPLACEMENT",
                  "Approve this replacement request?",
                )
              }
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
            >
              <Check size={18} />
              Approve
            </button>

            <button
              onClick={() =>
                handleAction(
                  "REJECT_REPLACEMENT",
                  "Reject this replacement request?",
                )
              }
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
            >
              <X size={18} />
              Reject
            </button>
          </>
        )}

        {/* ======================================
            REPLACEMENT APPROVED
        ====================================== */}
        {orderStatus === "REPLACEMENT_APPROVED" && (
          <button
            onClick={() =>
              handleAction(
                "SHIP_REPLACEMENT",
                "Mark this replacement as shipped?",
              )
            }
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
          >
            <Truck size={18} />
            Ship Replacement
          </button>
        )}

        {/* ======================================
            REPLACEMENT SHIPPED
        ====================================== */}
        {orderStatus === "REPLACEMENT_SHIPPED" && (
          <button
            onClick={() =>
              handleAction(
                "DELIVER_REPLACEMENT",
                "Mark this replacement as delivered?",
              )
            }
            className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-700"
          >
            <CheckCheck size={18} />
            Mark Delivered
          </button>
        )}
      </div>
    </div>
  );
};

export default ReturnActionButtons;
