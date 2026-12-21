import { CheckCircle, Clock, Truck, XCircle } from "lucide-react";

const ReturnTimeline = ({ order }) => {
  const { orderStatus } = order;

  let steps = [];

  // ======================================
  // Return Timeline
  // ======================================
  if (orderStatus.startsWith("RETURN")) {
    steps = [
      {
        title: "Return Requested",
        completed: true,
      },
      {
        title: "Return Approved",
        completed: ["RETURN_APPROVED", "RETURN_COMPLETED"].includes(
          orderStatus,
        ),
      },
      {
        title: "Refund Completed",
        completed: orderStatus === "RETURN_COMPLETED",
      },
      {
        title: "Return Rejected",
        completed: orderStatus === "RETURN_REJECTED",
        rejected: true,
      },
    ];
  }

  // ======================================
  // Replacement Timeline
  // ======================================
  else if (orderStatus.startsWith("REPLACEMENT")) {
    steps = [
      {
        title: "Replacement Requested",
        completed: true,
      },
      {
        title: "Replacement Approved",
        completed: [
          "REPLACEMENT_APPROVED",
          "REPLACEMENT_SHIPPED",
          "REPLACEMENT_DELIVERED",
        ].includes(orderStatus),
      },
      {
        title: "Replacement Shipped",
        completed: ["REPLACEMENT_SHIPPED", "REPLACEMENT_DELIVERED"].includes(
          orderStatus,
        ),
        truck: true,
      },
      {
        title: "Replacement Delivered",
        completed: orderStatus === "REPLACEMENT_DELIVERED",
      },
      {
        title: "Replacement Rejected",
        completed: orderStatus === "REPLACEMENT_REJECTED",
        rejected: true,
      },
    ];
  }

  const renderIcon = (step) => {
    if (!step.completed) {
      return <Clock className="text-gray-400" size={24} />;
    }

    if (step.rejected) {
      return <XCircle className="text-red-600" size={24} />;
    }

    if (step.truck) {
      return <Truck className="text-blue-600" size={24} />;
    }

    return <CheckCircle className="text-green-600" size={24} />;
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">Timeline</h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-4">
            {renderIcon(step)}

            <span
              className={`font-medium ${
                step.completed ? "text-gray-900" : "text-gray-400"
              }`}
            >
              {step.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReturnTimeline;
