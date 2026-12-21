import {
  Receipt,
  Tag,
  Wallet,
  Truck,
  BadgeIndianRupee,
  CircleDollarSign,
} from "lucide-react";

const OrderSummaryCard = ({ order }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
        <Receipt className="text-indigo-600" size={22} />
        Order Summary
      </h2>

      <div className="space-y-4">
        {/* Subtotal */}
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Subtotal</span>

          <span className="font-medium">₹{order.subTotal.toFixed(2)}</span>
        </div>

        {/* Coupon */}
        {order.couponDiscount > 0 && (
          <div className="flex items-center justify-between text-green-600">
            <div className="flex items-center gap-2">
              <Tag size={18} />
              <span>Coupon Discount</span>
            </div>

            <span className="font-semibold">
              -₹{order.couponDiscount.toFixed(2)}
            </span>
          </div>
        )}

        {/* Delivery */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck size={18} className="text-gray-500" />
            <span className="text-gray-600">Delivery Charge</span>
          </div>

          {order.deliveryCharge === 0 ? (
            <span className="font-semibold text-green-600">FREE</span>
          ) : (
            <span className="font-medium">
              ₹{order.deliveryCharge.toFixed(2)}
            </span>
          )}
        </div>

        {/* GST */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BadgeIndianRupee size={18} className="text-gray-500" />
            <span className="text-gray-600">GST</span>
          </div>

          <span className="font-medium">₹{order.gst.toFixed(2)}</span>
        </div>

        {/* Grand Total */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between text-lg font-bold">
            <div className="flex items-center gap-2">
              <CircleDollarSign size={20} className="text-indigo-600" />

              <span>Grand Total</span>
            </div>

            <span className="text-indigo-600">
              ₹{order.totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Payment Breakdown (Only when Wallet is Used) */}
        {order.walletUsed > 0 && (
          <div className="rounded-lg border bg-gray-50 p-4">
            <h3 className="mb-3 font-semibold text-gray-800">
              Payment Breakdown
            </h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Wallet size={18} className="text-blue-600" />
                  <span className="text-gray-600">Wallet Paid</span>
                </div>

                <span className="font-semibold text-blue-600">
                  ₹{order.walletUsed.toFixed(2)}
                </span>
              </div>

              {order.cardPaid > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    {order.paymentMethod} Paid
                  </span>

                  <span className="font-semibold text-indigo-600">
                    ₹{order.cardPaid.toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Coupon Code */}
        {order.coupon && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="text-sm text-green-700">Coupon Applied</p>

            <p className="mt-1 font-semibold text-green-800">{order.coupon}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderSummaryCard;
