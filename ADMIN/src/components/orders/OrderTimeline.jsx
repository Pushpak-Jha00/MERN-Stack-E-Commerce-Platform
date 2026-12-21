import {
  CheckCircle2,
  Circle,
  Package,
  Truck,
  Home,
  XCircle,
  RotateCcw,
  RefreshCw,
} from "lucide-react";

const statusIcons = {
  PLACED: Package,
  CONFIRMED: CheckCircle2,
  PACKED: Package,
  SHIPPED: Truck,
  OUT_FOR_DELIVERY: Truck,
  DELIVERED: Home,

  CANCELLED: XCircle,

  RETURN_REQUESTED: RotateCcw,
  RETURN_APPROVED: RotateCcw,
  RETURN_COMPLETED: CheckCircle2,
  RETURN_REJECTED: XCircle,

  REPLACEMENT_REQUESTED: RefreshCw,
  REPLACEMENT_APPROVED: RefreshCw,
  REPLACEMENT_SHIPPED: Truck,
  REPLACEMENT_DELIVERED: Home,
  REPLACEMENT_REJECTED: XCircle,
};

const statusColors = {
  PLACED: "text-blue-600",
  CONFIRMED: "text-cyan-600",
  PACKED: "text-yellow-600",
  SHIPPED: "text-purple-600",
  OUT_FOR_DELIVERY: "text-indigo-600",
  DELIVERED: "text-green-600",

  CANCELLED: "text-red-600",

  RETURN_REQUESTED: "text-orange-600",
  RETURN_APPROVED: "text-sky-600",
  RETURN_COMPLETED: "text-green-600",
  RETURN_REJECTED: "text-red-600",

  REPLACEMENT_REQUESTED: "text-orange-600",
  REPLACEMENT_APPROVED: "text-sky-600",
  REPLACEMENT_SHIPPED: "text-purple-600",
  REPLACEMENT_DELIVERED: "text-green-600",
  REPLACEMENT_REJECTED: "text-red-600",
};

const OrderTimeline = ({ history = [] }) => {
  if (!history.length) {
    return (
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-6 text-xl font-bold">Order Timeline</h2>

        <div className="flex flex-col items-center py-10 text-center">
          <Circle size={40} className="text-gray-300" />

          <p className="mt-4 text-gray-500">No timeline available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">Order Timeline</h2>

      <div className="space-y-6">
        {history.map((item, index) => {
          const Icon = statusIcons[item.status] || Circle;

          return (
            <div key={index} className="relative flex gap-4">
              {/* Vertical Line */}
              {index !== history.length - 1 && (
                <div className="absolute left-[11px] top-7 h-full w-0.5 bg-gray-200" />
              )}

              {/* Icon */}
              <div
                className={`relative z-10 rounded-full bg-white ${
                  statusColors[item.status] || "text-gray-500"
                }`}
              >
                <Icon size={22} />
              </div>

              {/* Content */}
              <div className="flex-1 rounded-lg border bg-gray-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-semibold">
                    {item.status.replaceAll("_", " ")}
                  </h4>

                  <span className="text-sm text-gray-500">
                    {new Date(item.updatedAt).toLocaleString()}
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  Updated By:
                  <span className="ml-1 font-medium text-gray-700">
                    {item.updatedBy}
                  </span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
