import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import useReturnStore from "../../store/return.store";

import ReturnStatusBadge from "../../components/returns/ReturnStatusBadge";
import ReturnActionButtons from "../../components/returns/ReturnActionButtons";
import ReturnTimeline from "../../components/returns/ReturnTimeline";

const ReturnDetailsPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    loading,
    selectedReturn,
    fetchReturnById,
    clearSelectedReturn,
    updateRequest,
  } = useReturnStore();

  useEffect(() => {
    fetchReturnById(id);

    return () => {
      clearSelectedReturn();
    };
  }, [id]);

  if (loading || !selectedReturn) {
    return (
      <div className="flex h-96 items-center justify-center">Loading...</div>
    );
  }

  const customer = selectedReturn.user;

  const showActions = [
    "RETURN_REQUESTED",
    "RETURN_APPROVED",
    "REPLACEMENT_REQUESTED",
    "REPLACEMENT_APPROVED",
    "REPLACEMENT_SHIPPED",
  ].includes(selectedReturn.orderStatus);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/returns"
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft size={18} />
          Back
        </Link>
      </div>

      {/* Order Information */}
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">Order Information</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="break-all font-mono text-sm">{selectedReturn._id}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Status</p>
            <ReturnStatusBadge status={selectedReturn.orderStatus} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Payment Method</p>
            <p>{selectedReturn.paymentMethod}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Amount</p>
            <p>₹{selectedReturn.totalPrice}</p>
          </div>
        </div>
      </div>

      {/* Customer */}
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">Customer</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p>
              {customer.firstName} {customer.lastName}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p>{customer.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p>{customer.phone}</p>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">Products</h2>

        <div className="space-y-4">
          {selectedReturn.orderItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b pb-4 last:border-none"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-20 rounded-lg border object-cover"
              />

              <div className="flex-1">
                <h4 className="text-lg font-semibold">{item.name}</h4>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span>
                    Qty:{" "}
                    <span className="font-medium text-gray-700">
                      {item.quantity}
                    </span>
                  </span>

                  {item.size && (
                    <span>
                      Size:{" "}
                      <span className="font-medium text-gray-700">
                        {item.size}
                      </span>
                    </span>
                  )}

                  {item.color && (
                    <span>
                      Color:{" "}
                      <span className="font-medium text-gray-700">
                        {item.color}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-500">
                  ₹{item.price} × {item.quantity}
                </p>

                <p className="text-xl font-bold text-indigo-600">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reason */}
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">Reason</h2>

        <p>
          {selectedReturn.returnReason ||
            selectedReturn.replacementReason ||
            "No reason provided."}
        </p>
      </div>

      {/* Timeline */}
      <ReturnTimeline order={selectedReturn} />

      {/* Actions */}
      {showActions && (
        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">Actions</h2>

          <ReturnActionButtons
            order={selectedReturn}
            onAction={async (id, action) => {
              const success = await updateRequest(id, action);

              if (success) {
                navigate("/returns");
              }
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ReturnDetailsPage;
