import { useEffect } from "react";
import { Gift, Tag, TicketPercent, CheckCircle2 } from "lucide-react";

import useCheckoutStore from "../../store/checkout.store";

const CouponSection = () => {
  const {
    couponCode,
    setCouponCode,
    loading,
    summary,
    availableCoupons,
    fetchAvailableCoupons,
  } = useCheckoutStore();

  useEffect(() => {
    fetchAvailableCoupons();
  }, [fetchAvailableCoupons]);

  const handleApplyCoupon = () => {
    setCouponCode(couponCode.trim().toUpperCase());
  };

  const handleRemoveCoupon = () => {
    setCouponCode("");
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}

      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100">
          <TicketPercent size={22} className="text-indigo-600" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900">Apply Coupon</h2>

          <p className="text-sm text-gray-500">Save more on your purchase</p>
        </div>
      </div>

      {/* Coupon Input */}

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
          className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500"
        />

        <button
          onClick={handleApplyCoupon}
          disabled={!couponCode.trim() || loading}
          className="rounded-xl bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Applying..." : "Apply"}
        </button>
      </div>

      {/* Available Coupons */}

      {availableCoupons.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-semibold">Available Coupons</h3>

          <div className="space-y-4">
            {availableCoupons.map((coupon) => (
              <div
                key={coupon._id}
                className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4 transition hover:border-indigo-500 hover:bg-indigo-50"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift size={18} className="text-green-600" />

                      <span className="rounded-lg bg-black px-3 py-1 text-sm font-semibold tracking-wide text-white">
                        {coupon.code}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-gray-700">
                      {coupon.discountType === "PERCENTAGE"
                        ? `${coupon.discountValue}% OFF`
                        : `₹${coupon.discountValue} OFF`}
                    </p>

                    <p className="text-xs text-gray-500">
                      Minimum Order ₹{coupon.minimumOrderAmount}
                    </p>
                  </div>

                  <button
                    onClick={() => setCouponCode(coupon.code)}
                    className="rounded-lg border border-black px-5 py-2 text-sm font-medium transition hover:bg-black hover:text-white"
                  >
                    Use Coupon
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Applied Coupon */}

      {summary?.coupon && (
        <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <CheckCircle2 size={22} className="mt-0.5 text-green-600" />

              <div>
                <h3 className="font-semibold text-green-700">
                  Coupon Applied Successfully
                </h3>

                <p className="mt-1 text-sm font-medium text-green-700">
                  {summary.coupon.code}
                </p>

                <p className="mt-1 text-sm text-green-600">
                  You saved ₹{summary.pricing.couponDiscount.toFixed(2)}
                </p>
              </div>
            </div>

            <button
              onClick={handleRemoveCoupon}
              className="text-sm font-semibold text-red-600 transition hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CouponSection;
