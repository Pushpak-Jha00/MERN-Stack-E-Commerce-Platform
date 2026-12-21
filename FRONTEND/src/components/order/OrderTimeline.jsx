import {
  CheckCircle2,
  Circle,
  Package,
  Box,
  Truck,
  Home,
  ClipboardCheck,
  XCircle,
} from "lucide-react";

const steps = [
  {
    status: "PLACED",
    title: "Order Placed",
    icon: ClipboardCheck,
  },
  {
    status: "CONFIRMED",
    title: "Confirmed",
    icon: CheckCircle2,
  },
  {
    status: "PACKED",
    title: "Packed",
    icon: Box,
  },
  {
    status: "SHIPPED",
    title: "Shipped",
    icon: Package,
  },
  {
    status: "OUT_FOR_DELIVERY",
    title: "Out For Delivery",
    icon: Truck,
  },
  {
    status: "DELIVERED",
    title: "Delivered",
    icon: Home,
  },
];

const OrderTimeline = ({ order }) => {
  if (order.orderStatus === "CANCELLED") {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <XCircle size={40} className="text-red-600" />

          <div>
            <h2 className="text-xl font-bold text-red-600">Order Cancelled</h2>

            <p className="text-sm text-gray-500">
              This order has been cancelled.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      {/* Header */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Order Tracking</h2>

        <span className="rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700">
          {order.orderStatus.replaceAll("_", " ")}
        </span>
      </div>

      {/* Timeline */}

      <div className="space-y-4">
        {steps.map((step, index) => {
          const history = order.statusHistory.find(
            (item) => item.status === step.status,
          );

          const completed = !!history;

          const Icon = step.icon;

          return (
            <div key={step.status} className="relative flex gap-4">
              {/* Connector */}

              {index !== steps.length - 1 && (
                <div
                  className={`absolute left-5 top-10 h-full w-0.5 ${
                    completed ? "bg-green-500" : "bg-gray-200"
                  }`}
                />
              )}

              {/* Icon */}

              <div
                className={`z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  completed
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {completed ? <Icon size={18} /> : <Circle size={18} />}
              </div>

              {/* Content */}

              <div className="flex-1 pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3
                    className={`font-semibold ${
                      completed ? "text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {history && (
                    <>
                      <span className="text-sm text-gray-500">
                        {new Date(history.updatedAt).toLocaleString()}
                      </span>

                      <span className="text-xs text-gray-400">
                        • {history.updatedBy}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
