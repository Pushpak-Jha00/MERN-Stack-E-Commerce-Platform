import {
  MapPin,
  Phone,
  Receipt,
  Wallet,
  Tag,
  Truck,
  BadgeIndianRupee,
  ShieldCheck,
  User,
  Landmark,
  Building2,
  Globe,
} from "lucide-react";

const paymentStatusColors = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-blue-100 text-blue-700",
};

const OrderSummary = ({ order }) => {
  const address = order.shippingAddress;

  const walletUsed = order.walletUsed || 0;

  const payableAmount =
    order.payableAmount ?? Math.max(order.totalPrice - walletUsed, 0);

  const paymentMethod =
    walletUsed >= order.totalPrice
      ? "Wallet"
      : walletUsed > 0
        ? `Wallet + ${order.paymentMethod}`
        : order.paymentMethod;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* ================= Shipping ================= */}

      {/* ================= Shipping ================= */}

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        {/* Header */}

        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/20 p-3">
              <MapPin size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Shipping Address</h2>

              <p className="text-sm text-indigo-100">Delivery Information</p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-6">
          {/* User */}

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">{address.fullName}</h3>

              <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                <Phone size={15} />

                {address.phone}
              </div>
            </div>

            <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              <ShieldCheck size={14} className="mr-1 inline" />
              Verified
            </div>
          </div>

          <div className="border-t" />

          {/* Address */}

          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 text-indigo-600" />

              <div>
                <p>{address.addressLine1}</p>

                {address.addressLine2 && <p>{address.addressLine2}</p>}
              </div>
            </div>

            {address.landmark && (
              <div className="flex items-center gap-3">
                <Landmark size={17} className="text-indigo-600" />

                <span>{address.landmark}</span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <Building2 size={17} className="text-indigo-600" />

              <span>
                {address.city}, {address.state}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Globe size={17} className="text-indigo-600" />

              <span>
                {address.country} • {address.postalCode}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Payment ================= */}

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/20 p-3">
              <Receipt size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Payment Summary</h2>

              <p className="text-sm text-emerald-100">Billing Details</p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex justify-between">
            <span className="text-gray-500">Payment Method</span>

            <span className="font-semibold">{paymentMethod}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Payment Status</span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                paymentStatusColors[order.paymentStatus]
              }`}
            >
              {order.paymentStatus}
            </span>
          </div>

          <hr />

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>

              <span>₹{order.subTotal.toFixed(2)}</span>
            </div>

            {order.couponDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Coupon Discount</span>

                <span>
                  -₹
                  {order.couponDiscount.toFixed(2)}
                </span>
              </div>
            )}

            {walletUsed > 0 && (
              <div className="flex justify-between text-blue-600">
                <div className="flex items-center gap-2">
                  <Wallet size={16} />
                  Wallet Used
                </div>

                <span>-₹{walletUsed.toFixed(2)}</span>
              </div>
            )}

            {payableAmount > 0 && (
              <div className="flex justify-between">
                <span>Paid via {order.paymentMethod}</span>

                <span>₹{payableAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <Truck size={16} />
                Delivery
              </div>

              {order.deliveryCharge === 0 ? (
                <span className="font-semibold text-green-600">FREE</span>
              ) : (
                <span>₹{order.deliveryCharge.toFixed(2)}</span>
              )}
            </div>

            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <BadgeIndianRupee size={16} />
                GST
              </div>

              <span>₹{order.gst.toFixed(2)}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 p-5">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">Grand Total</span>

              <span className="text-3xl font-bold text-indigo-600">
                ₹{order.totalPrice.toFixed(2)}
              </span>
            </div>
          </div>

          {order.coupon && (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
              <div className="flex items-center gap-2 font-semibold text-green-700">
                <Tag size={18} />
                Coupon Applied
              </div>

              <p className="mt-2 text-lg font-bold text-green-800">
                {order.coupon}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
