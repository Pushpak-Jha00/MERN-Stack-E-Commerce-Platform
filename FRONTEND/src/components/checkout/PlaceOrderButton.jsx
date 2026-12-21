import {
  ShoppingBag,
  Lock,
  ArrowRight,
  AlertCircle,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import useCheckoutStore from "../../store/checkout.store";
import useSettingStore from "../../store/setting.store";

const PlaceOrderButton = () => {
  const navigate = useNavigate();

  const { settings } = useSettingStore();

  const { paymentMethod, loading, summary, placeOrder, startStripeCheckout } =
    useCheckoutStore();

  const payment = settings?.payment;

  const payableAmount = summary?.pricing?.payableAmount ?? 0;

  const walletOnly = payment?.walletEnabled && payableAmount === 0 && summary;

  const hasPaymentMethod =
    !settings || walletOnly || payment?.codEnabled || payment?.stripeEnabled;

  const handlePlaceOrder = async () => {
    if (!summary || !hasPaymentMethod) return;

    // Wallet Only
    if (walletOnly || paymentMethod === "COD") {
      const order = await placeOrder();

      if (order) {
        navigate(`/orders/${order._id}`);
      }

      return;
    }

    const order = await startStripeCheckout();

    if (order?._id) {
      navigate(`/orders/${order._id}`);
    }
  };

  if (settings && !hasPaymentMethod) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-start gap-3">
          <AlertCircle size={22} className="mt-0.5 text-red-600" />

          <div>
            <h3 className="font-semibold text-red-700">Payment Unavailable</h3>

            <p className="mt-1 text-sm text-red-600">
              No payment methods are currently available. Please try again later
              or contact support.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        onClick={handlePlaceOrder}
        disabled={loading || !summary}
        className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-black px-6 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {loading ? (
          <>
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Processing...
          </>
        ) : walletOnly ? (
          <>
            <Wallet size={20} />
            Place Order
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </>
        ) : paymentMethod === "COD" ? (
          <>
            <ShoppingBag size={20} />
            Place Order
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </>
        ) : (
          <>
            <Lock size={20} />
            Proceed to Secure Payment
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      {/* Trust Message */}

      <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3">
        <div className="flex items-start gap-3">
          <Lock size={18} className="mt-0.5 text-green-600" />

          <div>
            <p className="font-medium text-green-700">Safe & Secure Checkout</p>

            <p className="mt-1 text-sm text-green-600">
              Your payment and personal information are protected using
              industry-standard encryption.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Info */}

      <div className="text-center text-sm text-gray-500">
        {walletOnly
          ? "Your wallet balance covers this order. No additional payment is required."
          : paymentMethod === "COD"
            ? "You'll pay when your order is delivered."
            : "You'll be redirected to our secure payment gateway."}
      </div>
    </div>
  );
};

export default PlaceOrderButton;
