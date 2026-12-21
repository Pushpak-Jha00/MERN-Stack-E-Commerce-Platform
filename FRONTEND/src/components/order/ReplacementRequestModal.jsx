import { useEffect, useMemo, useState } from "react";
import { RefreshCcw } from "lucide-react";

import { getProductById } from "../../api/product.api";
import useOrderStore from "../../store/order.store";

const REPLACEMENT_WINDOW_DAYS = 7;

const ReplacementRequestModal = ({ order }) => {
  const { requestReplacement, loading } = useOrderStore();

  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [replacementSize, setReplacementSize] = useState("");
  const [availableSizes, setAvailableSizes] = useState([]);

  const [selectedOrderItemId, setSelectedOrderItemId] = useState(
    order.orderItems?.[0]?._id?.toString() || "",
  );

  // ======================================
  // Selected Order Item
  // ======================================

  const selectedOrderItem = useMemo(() => {
    return order.orderItems.find(
      (item) => item._id?.toString() === selectedOrderItemId,
    );
  }, [order.orderItems, selectedOrderItemId]);

  // ======================================
  // Fetch Product Sizes
  // ======================================

  useEffect(() => {
    if (!selectedOrderItem) {
      setAvailableSizes([]);
      return;
    }

    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(selectedOrderItem.product);

        if (data.product?.hasSizes) {
          setAvailableSizes(data.product.sizes || []);
        } else {
          setAvailableSizes([]);
        }
      } catch (error) {
        console.error(error);
        setAvailableSizes([]);
      }
    };

    fetchProduct();
  }, [selectedOrderItem]);

  const hasSizes = availableSizes.length > 0;

  // ======================================
  // Replacement Window
  // ======================================

  const canRequestReplacement = useMemo(() => {
    if (order.orderStatus !== "DELIVERED") return false;

    if (!order.deliveredAt) return false;

    const expiry = new Date(order.deliveredAt);

    expiry.setDate(expiry.getDate() + REPLACEMENT_WINDOW_DAYS);

    return new Date() <= expiry;
  }, [order]);

  // ======================================
  // Close Modal
  // ======================================

  const closeModal = () => {
    setOpen(false);
    setReason("");
    setReplacementSize("");
    setAvailableSizes([]);
    setSelectedOrderItemId(order.orderItems?.[0]?._id?.toString() || "");
  };

  // ======================================
  // Submit
  // ======================================

  const handleSubmit = async () => {
    console.log({
      orderId: order._id,
      selectedOrderItemId,
      reason,
      replacementSize,
    });
    if (!reason.trim()) return;

    if (hasSizes && !replacementSize) return;

    const success = await requestReplacement(
      order._id,
      selectedOrderItemId,
      reason,
      replacementSize,
    );

    if (success) {
      closeModal();
    }
  };

  // ======================================
  // Already Requested
  // ======================================

  if (
    [
      "REPLACEMENT_REQUESTED",
      "REPLACEMENT_APPROVED",
      "REPLACEMENT_SHIPPED",
      "REPLACEMENT_DELIVERED",
    ].includes(order.orderStatus)
  ) {
    return (
      <button
        disabled
        className="cursor-not-allowed rounded-lg bg-gray-400 px-5 py-2 text-white"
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
        disabled={!canRequestReplacement}
        className={`rounded-lg px-5 py-2 text-white transition ${
          canRequestReplacement
            ? "bg-blue-600 hover:bg-blue-700"
            : "cursor-not-allowed bg-gray-400"
        }`}
      >
        {canRequestReplacement
          ? "Request Replacement"
          : "Replacement Window Expired"}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
            {/* Header */}

            <div className="border-b p-6">
              <div className="flex items-center gap-3">
                <RefreshCcw size={24} className="text-blue-600" />

                <div>
                  <h2 className="text-xl font-bold">Request Replacement</h2>

                  <p className="text-sm text-gray-500">
                    Select the product you want to replace.
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}

            <div className="space-y-5 p-6">
              {/* Product */}

              <div>
                <label className="mb-2 block font-medium">Product</label>

                <select
                  value={selectedOrderItemId}
                  onChange={(e) => {
                    setSelectedOrderItemId(e.target.value);
                    setReplacementSize("");
                  }}
                  className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                >
                  {order.orderItems.map((item) => (
                    <option key={item._id} value={item._id.toString()}>
                      {item.name}
                      {item.size ? ` (${item.size})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reason */}

              <div>
                <label className="mb-2 block font-medium">Reason</label>

                <textarea
                  rows={4}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Describe the issue..."
                  className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Replacement Size */}

              {hasSizes && (
                <div>
                  <label className="mb-2 block font-medium">New Size</label>

                  <select
                    value={replacementSize}
                    onChange={(e) => setReplacementSize(e.target.value)}
                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                  >
                    <option value="">Choose Replacement Size</option>

                    {availableSizes.map((size) => (
                      <option
                        key={size.size}
                        value={size.size}
                        disabled={size.stock <= 0}
                      >
                        {size.size}
                        {size.stock <= 0
                          ? " (Out of Stock)"
                          : ` (${size.stock} Left)`}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Footer */}

            <div className="flex justify-end gap-3 border-t p-6">
              <button
                onClick={closeModal}
                className="rounded-lg border px-5 py-2"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                disabled={
                  loading || !reason.trim() || (hasSizes && !replacementSize)
                }
                className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReplacementRequestModal;
