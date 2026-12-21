import { CreditCard, Gift, Receipt, Truck, Wallet } from "lucide-react";

import useCheckoutStore from "../../store/checkout.store";

const CheckoutSummary = () => {
  const { summary, loading } = useCheckoutStore();

  const pricing = summary?.pricing;

  if (!pricing) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-gray-900">Order Summary</h2>

        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 py-12 text-center text-gray-500">
          {loading
            ? "Calculating your order..."
            : "Select a delivery address to view your order summary."}
        </div>
      </div>
    );
  }

  const summaryItems = [
    {
      icon: Receipt,
      label: "Subtotal",
      value: `₹${pricing.subTotal.toFixed(2)}`,
    },
    {
      icon: Gift,
      label: "Coupon Discount",
      value: `-₹${pricing.couponDiscount.toFixed(2)}`,
      valueClass: "text-green-600",
    },
    {
      icon: Truck,
      label: "Delivery Charge",
      value:
        pricing.deliveryCharge === 0
          ? "FREE"
          : `₹${pricing.deliveryCharge.toFixed(2)}`,
      valueClass: pricing.deliveryCharge === 0 ? "text-green-600" : "",
    },
    {
      icon: Receipt,
      label: "GST",
      value: `₹${pricing.gst.toFixed(2)}`,
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}

      <div className="border-b px-6 py-5">
        <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

        <p className="mt-1 text-sm text-gray-500">
          Review your payment details
        </p>
      </div>

      {/* Summary */}

      <div className="space-y-5 p-6">
        {summaryItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon size={18} className="text-gray-500" />

                <span className="text-gray-600">{item.label}</span>
              </div>

              <span
                className={`font-semibold ${
                  item.valueClass || "text-gray-900"
                }`}
              >
                {item.value}
              </span>
            </div>
          );
        })}

        {/* Grand Total */}

        <div className="border-t pt-5">
          <div className="flex items-center justify-between text-lg font-bold">
            <span>Grand Total</span>

            <span>₹{pricing.grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Wallet */}

        {pricing.walletBalance > 0 && (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wallet size={18} className="text-blue-600" />

                <span className="text-gray-600">Wallet Balance</span>
              </div>

              <span className="font-semibold text-blue-600">
                ₹{pricing.walletBalance.toFixed(2)}
              </span>
            </div>

            {pricing.walletUsed > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Wallet Used</span>

                <span className="font-semibold text-blue-600">
                  -₹{pricing.walletUsed.toFixed(2)}
                </span>
              </div>
            )}
          </>
        )}

        {/* Payable */}

        <div className="rounded-2xl bg-indigo-600 p-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard size={22} />

              <div>
                <p className="text-sm opacity-90">Amount Payable</p>

                <h3 className="text-2xl font-bold">
                  ₹{pricing.payableAmount.toFixed(2)}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Coupon */}

        {summary?.coupon && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <div className="flex items-center gap-2">
              <Gift size={18} className="text-green-600" />

              <p className="font-semibold text-green-700">Coupon Applied</p>
            </div>

            <p className="mt-2 text-sm font-medium text-green-700">
              {summary.coupon.code}
            </p>

            <p className="mt-1 text-sm text-green-600">
              You saved ₹{pricing.couponDiscount.toFixed(2)} on this order.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutSummary;
