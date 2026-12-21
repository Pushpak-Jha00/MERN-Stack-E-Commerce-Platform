import { useEffect } from "react";

import useOrderStore from "../../store/order.store";

import OrderTable from "../../components/orders/OrderTable";

const OrdersPage = () => {
  const { orders, loading, page, totalPages, totalOrders, fetchOrders } =
    useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>

          <p className="text-gray-500">Total Orders : {totalOrders}</p>
        </div>

        <button
          onClick={() => fetchOrders(page)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        >
          Refresh
        </button>
      </div>

      <OrderTable orders={orders} />

      <div className="flex items-center justify-between">
        <button
          disabled={page === 1}
          onClick={() => fetchOrders(page - 1)}
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => fetchOrders(page + 1)}
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default OrdersPage;
