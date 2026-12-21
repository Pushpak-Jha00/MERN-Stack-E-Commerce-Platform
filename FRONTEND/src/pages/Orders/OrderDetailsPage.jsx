import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, CreditCard, Package } from "lucide-react";

import socket from "../../socket/socket";

import useOrderStore from "../../store/order.store";

import OrderTimeline from "../../components/order/OrderTimeline.jsx";
import ReturnTimeline from "../../components/order/ReturnTimeline.jsx";
import OrderItems from "../../components/order/OrderItems.jsx";
import OrderSummary from "../../components/order/OrderSummary.jsx";
import OrderActions from "../../components/order/OrderActions.jsx";
import OrderShippingCard from "../../components/order/OrderShippingCard.jsx";
import OrderPaymentCard from "../../components/order/OrderPaymentCard.jsx";

const statusColors = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-cyan-100 text-cyan-700",
  PACKED: "bg-yellow-100 text-yellow-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  OUT_FOR_DELIVERY: "bg-indigo-100 text-indigo-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",

  RETURN_REQUESTED: "bg-orange-100 text-orange-700",
  RETURN_APPROVED: "bg-orange-100 text-orange-700",
  RETURN_COMPLETED: "bg-green-100 text-green-700",
  RETURN_REJECTED: "bg-red-100 text-red-700",

  REPLACEMENT_REQUESTED: "bg-orange-100 text-orange-700",
  REPLACEMENT_APPROVED: "bg-blue-100 text-blue-700",
  REPLACEMENT_SHIPPED: "bg-purple-100 text-purple-700",
  REPLACEMENT_DELIVERED: "bg-green-100 text-green-700",
  REPLACEMENT_REJECTED: "bg-red-100 text-red-700",
};

const OrderDetailsPage = () => {
  const { id } = useParams();

  const { order, loading, fetchOrderById } = useOrderStore();

  useEffect(() => {
    if (!id) return;

    // Fetch order initially
    fetchOrderById(id);

    // Listen for order status updates
    const handleStatusUpdate = (data) => {
      const updatedOrderId =
        data?.orderId?._id || data?.orderId || data?.order?._id;

      console.log("Socket event received:", data);

      if (String(updatedOrderId) === String(id)) {
        console.log("Refreshing order details...");
        fetchOrderById(id);
      }
    };

    socket.on("order-status-updated", handleStatusUpdate);

    return () => {
      socket.off("order-status-updated", handleStatusUpdate);
    };
  }, [id, fetchOrderById]);

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

          <p className="text-gray-500">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="text-center">
          <Package className="mx-auto mb-4 text-gray-400" size={60} />

          <h2 className="text-2xl font-bold">Order not found</h2>

          <p className="mt-2 text-gray-500">
            The requested order doesn't exist.
          </p>

          <Link
            to="/orders"
            className="mt-6 inline-flex rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      {/* Header */}

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <Link
          to="/orders"
          className="mb-5 inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft size={18} />
          Back to Orders
        </Link>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Order #{order.orderNumber}</h1>

            <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} />

                {new Date(order.createdAt).toLocaleString()}
              </div>

              <div className="flex items-center gap-2">
                <CreditCard size={16} />

                {order.paymentMethod}
              </div>
            </div>
          </div>

          <span
            className={`rounded-full px-5 py-2 text-sm font-semibold ${
              statusColors[order.orderStatus]
            }`}
          >
            {order.orderStatus.replaceAll("_", " ")}
          </span>
        </div>
      </div>

      {/* Status Message */}

      {(order.orderStatus === "CANCELLED" ||
        order.orderStatus.startsWith("RETURN") ||
        order.orderStatus.startsWith("REPLACEMENT")) && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
          <h3 className="font-semibold text-orange-700">Order Update</h3>

          <p className="mt-2 text-orange-600">
            Current Status:{" "}
            <strong>{order.orderStatus.replaceAll("_", " ")}</strong>
          </p>
        </div>
      )}

      {/* Timeline */}

      <OrderTimeline order={order} />

      {(order.orderStatus.startsWith("RETURN") ||
        order.orderStatus.startsWith("REPLACEMENT")) && (
        <ReturnTimeline order={order} />
      )}

      {/* Products */}

      <OrderItems order={order} />

      {/* Shipping & Payment */}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* <OrderShippingCard order={order} /> */}

        {/* <OrderPaymentCard order={order} /> */}
      </div>

      {/* Summary */}

      <OrderSummary order={order} />

      {/* Actions */}

      <OrderActions order={order} />
    </section>
  );
};

export default OrderDetailsPage;
