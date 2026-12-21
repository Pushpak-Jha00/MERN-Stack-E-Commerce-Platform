import { format } from "date-fns";
import { ShoppingBag } from "lucide-react";

const getStatusStyle = (status) => {
  switch (status) {
    case "DELIVERED":
      return "bg-emerald-100 text-emerald-700";

    case "SHIPPED":
      return "bg-blue-100 text-blue-700";

    case "PROCESSING":
      return "bg-amber-100 text-amber-700";

    case "PENDING":
      return "bg-orange-100 text-orange-700";

    case "CANCELLED":
      return "bg-red-100 text-red-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
};

const RecentOrders = ({ orders }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Recent Orders</h2>

          <p className="mt-1 text-sm text-slate-500">
            Track the latest customer orders placed in your store.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <ShoppingBag size={24} />
        </div>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ShoppingBag size={48} className="mb-4 text-slate-300" />

          <h3 className="text-lg font-semibold text-slate-800">
            No Recent Orders
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Customer orders will appear here once purchases are made.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Order ID
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Customer
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Payment
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="transition-colors duration-300 hover:bg-slate-50"
                >
                  <td className="px-6 py-5 font-semibold text-slate-900">
                    #{order.orderNumber || order._id.slice(-6)}
                  </td>

                  <td className="px-6 py-5">
                    <div>
                      <p className="font-medium text-slate-900">
                        {order.user?.firstName} {order.user?.lastName}
                      </p>

                      <p className="text-sm text-slate-500">
                        {order.user?.email}
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-5 font-semibold text-slate-900">
                    ₹{order.totalPrice.toLocaleString()}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase text-slate-700">
                      {order.paymentMethod}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        order.orderStatus,
                      )}`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-sm text-slate-500">
                    {format(new Date(order.createdAt), "dd MMM yyyy")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentOrders;
