import { useState } from "react";
import { AlertTriangle, X, Ban } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import useOrderStore from "../../store/order.store";

const CANCEL_REASONS = [
  "Ordered by mistake",
  "Found a better price",
  "Delivery is taking too long",
  "Changed my mind",
  "Other",
];

const CancelOrderModal = ({ order }) => {
  const { cancelOrder, loading } = useOrderStore();

  const [open, setOpen] = useState(false);

  const [selectedReason, setSelectedReason] = useState("");

  const [customReason, setCustomReason] = useState("");

  const canCancel = ["PLACED", "CONFIRMED"].includes(order.orderStatus);

  if (!canCancel) return null;

  const handleSubmit = async () => {
    const finalReason =
      selectedReason === "Other" ? customReason.trim() : selectedReason;

    if (!finalReason) return;

    const success = await cancelOrder(order._id, finalReason);

    if (success) {
      setSelectedReason("");
      setCustomReason("");
      setOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700"
      >
        <Ban size={18} />
        Cancel Order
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

              <div className="flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 px-8 py-6 text-white">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-white/20 p-3">
                    <AlertTriangle size={28} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">Cancel Order</h2>

                    <p className="mt-1 text-sm text-red-100">
                      #{order.orderNumber}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl p-2 transition hover:bg-white/20"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Body */}

              <div className="space-y-6 p-8">
                <p className="text-gray-600">
                  Please let us know why you're cancelling this order.
                </p>

                <select
                  value={selectedReason}
                  onChange={(e) => setSelectedReason(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 p-4 transition focus:border-red-500 focus:outline-none"
                >
                  <option value="">Select cancellation reason</option>

                  {CANCEL_REASONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                {selectedReason === "Other" && (
                  <textarea
                    rows={4}
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    placeholder="Describe your reason..."
                    className="w-full rounded-xl border border-gray-300 p-4 transition focus:border-red-500 focus:outline-none"
                  />
                )}

                <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                  <p className="text-sm leading-6 text-red-700">
                    Once cancelled, your order cannot be restored. If you've
                    already paid, your refund will be processed according to
                    your payment method.
                  </p>
                </div>
              </div>

              {/* Footer */}

              <div className="flex justify-end gap-4 border-t bg-gray-50 px-8 py-5">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
                >
                  Keep Order
                </button>

                <button
                  disabled={
                    loading ||
                    (selectedReason === "Other"
                      ? !customReason.trim()
                      : !selectedReason)
                  }
                  onClick={handleSubmit}
                  className="rounded-xl bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Cancelling..." : "Confirm Cancellation"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CancelOrderModal;
