import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import useOrderStore from "../../store/order.store";

const RETURN_WINDOW_DAYS = 7;

const RETURN_REASONS = [
  "Product arrived damaged",
  "Received the wrong product",
  "Wrong size / Doesn't fit",
  "Wrong color received",
  "Product quality is not as expected",
  "Product is different from the description",
  "Missing parts or accessories",
  "Delivery was delayed",
  "Changed my mind",
  "Ordered by mistake",
  "Found a better price elsewhere",
  "Other",
];

const ReturnRequestModal = ({ order }) => {
  const { requestReturn, loading } = useOrderStore();

  const [open, setOpen] = useState(false);

  const [selectedReason, setSelectedReason] = useState("");

  const [customReason, setCustomReason] = useState("");

  // ======================================
  // Return Window
  // ======================================

  const canRequestReturn = useMemo(() => {
    if (order.orderStatus !== "DELIVERED") return false;

    if (!order.deliveredAt) return false;

    const expiry = new Date(order.deliveredAt);

    expiry.setDate(expiry.getDate() + RETURN_WINDOW_DAYS);

    return new Date() <= expiry;
  }, [order]);

  // ======================================
  // Close Modal
  // ======================================

  const closeModal = () => {
    setOpen(false);
    setSelectedReason("");
    setCustomReason("");
  };

  // ======================================
  // Submit
  // ======================================

  const handleSubmit = async () => {
    const finalReason =
      selectedReason === "Other" ? customReason.trim() : selectedReason;

    if (!finalReason) return;

    const success = await requestReturn(order._id, finalReason);

    if (success) {
      closeModal();
    }
  };

  // ======================================
  // Already Requested
  // ======================================

  if (
    ["RETURN_REQUESTED", "RETURN_APPROVED", "RETURN_COMPLETED"].includes(
      order.orderStatus,
    )
  ) {
    return (
      <button
        disabled
        className="cursor-not-allowed rounded-xl bg-gray-400 px-5 py-3 font-medium text-white"
      >
        {order.orderStatus
          .replaceAll("_", " ")
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase())}
      </button>
    );
  }

  // ======================================
  // Only Delivered Orders
  // ======================================

  if (order.orderStatus !== "DELIVERED") {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        disabled={!canRequestReturn}
        className={`rounded-xl px-5 py-3 font-medium text-white transition ${
          canRequestReturn
            ? "bg-orange-500 hover:bg-orange-600"
            : "cursor-not-allowed bg-gray-400"
        }`}
      >
        {canRequestReturn ? "Request Return" : "Return Window Expired"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{
                y: 30,
                opacity: 0,
                scale: 0.96,
              }}
              animate={{
                y: 0,
                opacity: 1,
                scale: 1,
              }}
              exit={{
                y: 20,
                opacity: 0,
              }}
              className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              {/* Header */}

              <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-6 text-white">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-white/20 p-3">
                    <RotateCcw size={28} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">Request Return</h2>

                    <p className="mt-1 text-sm text-orange-100">
                      Order #{order.orderNumber}
                    </p>
                  </div>
                </div>
              </div>

              {/* Body */}

              <div className="space-y-6 p-8">
                <p className="text-gray-600">
                  Select the reason for returning your order. This helps us
                  process your request faster.
                </p>

                <div>
                  <label className="mb-2 block font-medium">
                    Return Reason
                  </label>

                  <select
                    value={selectedReason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 p-4 transition focus:border-orange-500 focus:outline-none"
                  >
                    <option value="">Select a return reason</option>

                    {RETURN_REASONS.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedReason === "Other" && (
                  <div>
                    <label className="mb-2 block font-medium">
                      Additional Details
                    </label>

                    <textarea
                      rows={4}
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      placeholder="Please describe the reason for your return..."
                      className="w-full rounded-xl border border-gray-300 p-4 transition focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                )}

                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                  <p className="text-sm leading-6 text-orange-700">
                    Once your request is submitted, our team will review it. If
                    approved, you'll receive further instructions for the return
                    and any eligible refund.
                  </p>
                </div>
              </div>

              {/* Footer */}

              <div className="flex justify-end gap-4 border-t bg-gray-50 px-8 py-5">
                <button
                  onClick={closeModal}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSubmit}
                  disabled={
                    loading ||
                    (selectedReason === "Other"
                      ? !customReason.trim()
                      : !selectedReason)
                  }
                  className="rounded-xl bg-orange-500 px-6 py-3 font-medium text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ReturnRequestModal;
