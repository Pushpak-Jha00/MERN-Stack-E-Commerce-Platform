import { PackageSearch } from "lucide-react";

import OrderRow from "./OrderRow";

const OrderTable = ({ orders }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-4">
        <h2 className="text-xl font-bold">Orders</h2>

        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
          {orders.length} {orders.length === 1 ? "Order" : "Orders"}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <PackageSearch size={60} className="text-gray-300" />

          <h3 className="mt-4 text-lg font-semibold text-gray-800">
            No Orders Found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Orders will appear here once customers place them.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Order
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Customer
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Total
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Payment
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Payment Status
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Order Status
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <OrderRow key={order._id} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderTable;
