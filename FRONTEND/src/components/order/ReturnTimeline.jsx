import {
  CheckCircle2,
  Circle,
  RotateCcw,
  RefreshCcw,
  Wallet,
} from "lucide-react";

const RETURN_STEPS = [
  "RETURN_REQUESTED",
  "RETURN_APPROVED",
  "RETURN_COMPLETED",
];

const REPLACEMENT_STEPS = [
  "REPLACEMENT_REQUESTED",
  "REPLACEMENT_APPROVED",
  "REPLACEMENT_SHIPPED",
  "REPLACEMENT_DELIVERED",
];

const refundColors = {
  NONE: "bg-gray-100 text-gray-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  PROCESSING: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
};

const ReturnTimeline = ({ order }) => {
  const isReturn = order.orderStatus.startsWith("RETURN");

  const steps = isReturn ? RETURN_STEPS : REPLACEMENT_STEPS;

  const currentStep = steps.indexOf(order.orderStatus);

  if (currentStep === -1) return null;

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      {/* Header */}

      <div className="mb-8 flex items-center gap-3">
        {isReturn ? (
          <RotateCcw className="text-orange-500" size={24} />
        ) : (
          <RefreshCcw className="text-blue-600" size={24} />
        )}

        <div>
          <h2 className="text-xl font-bold">
            {isReturn ? "Return Timeline" : "Replacement Timeline"}
          </h2>

          <p className="text-sm text-gray-500">
            Track the current progress of your request.
          </p>
        </div>
      </div>

      {/* Timeline */}

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        {steps.map((step, index) => {
          const completed = index <= currentStep;
          const active = index === currentStep;

          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                {completed ? (
                  <CheckCircle2 size={30} className="text-green-600" />
                ) : (
                  <Circle size={30} className="text-gray-300" />
                )}

                <span
                  className={`mt-3 text-center text-sm font-medium ${
                    active
                      ? "text-black"
                      : completed
                        ? "text-gray-700"
                        : "text-gray-400"
                  }`}
                >
                  {step.replaceAll("_", " ")}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`mx-4 hidden h-1 flex-1 rounded-full lg:block ${
                    index < currentStep ? "bg-green-600" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Refund */}

      {isReturn && order.refundStatus !== "NONE" && (
        <div className="mt-8 rounded-xl border bg-gray-50 p-5">
          <div className="flex items-center gap-3">
            <Wallet size={22} className="text-indigo-600" />

            <div className="flex-1">
              <p className="font-semibold">Refund Status</p>

              <p className="mt-1 text-sm text-gray-500">
                Refund progress for this return request.
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                refundColors[order.refundStatus]
              }`}
            >
              {order.refundStatus.replaceAll("_", " ")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReturnTimeline;
