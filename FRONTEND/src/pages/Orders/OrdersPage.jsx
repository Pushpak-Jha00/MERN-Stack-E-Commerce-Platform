import { useEffect } from "react";
import { ClipboardList, RefreshCw } from "lucide-react";

import socket from "../../socket/socket";

import useOrderStore from "../../store/order.store";

import OrderCard from "../../components/order/OrderCard";

const OrdersPage = () => {
  const { orders, loading, fetchMyOrders } = useOrderStore();

  // ======================================
  // Fetch Orders
  // ======================================
  useEffect(() => {
    fetchMyOrders();
  }, []);

  // ======================================
  // Realtime Updates
  // ======================================
  useEffect(() => {
    const handleOrderUpdate = ({ orderId }) => {
      console.log("Order Updated:", orderId);

      fetchMyOrders();
    };

    socket.on("order-status-updated", handleOrderUpdate);

    return () => {
      socket.off("order-status-updated", handleOrderUpdate);
    };
  }, []);

  // ======================================
  // Loading
  // ======================================
  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

          <p className="text-gray-500">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-8">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex flex-col gap-4 rounded-2xl border bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Orders</h1>

          <p className="mt-2 text-gray-500">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"} Found
          </p>
        </div>

        <button
          onClick={fetchMyOrders}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* ======================================
          Orders
      ====================================== */}

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-white py-20 text-center shadow-sm">
          <ClipboardList className="mx-auto text-gray-300" size={70} />

          <h2 className="mt-6 text-2xl font-bold">No Orders Yet</h2>

          <p className="mt-3 text-gray-500">
            Looks like you haven't placed your first order.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>
      )}
    </section>
  );
};

export default OrdersPage;
