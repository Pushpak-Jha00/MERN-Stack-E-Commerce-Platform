import { useEffect } from "react";
import { Banknote, CreditCard, CheckCircle2, Lock, Wallet } from "lucide-react";

import useCheckoutStore from "../../store/checkout.store";
import useSettingStore from "../../store/setting.store";

const PaymentMethod = () => {
  const { paymentMethod, setPaymentMethod, summary } = useCheckoutStore();

  const { settings } = useSettingStore();

  const payment = settings?.payment;

  const payableAmount = summary?.pricing?.payableAmount ?? 0;

  const walletOnly = payment?.walletEnabled && payableAmount === 0 && summary;

  const methods = [
    payment?.codEnabled && {
      id: "COD",
      title: "Cash on Delivery",
      description: "Pay when your order is delivered.",
      icon: Banknote,
    },

    payment?.stripeEnabled && {
      id: "CARD",
      title: "Credit / Debit Card",
      description: "Secure payment powered by Stripe.",
      icon: CreditCard,
    },
  ].filter(Boolean);

  console.log("===== PAYMENT DEBUG =====");
  console.log("settings:", settings);
  console.log("payment:", payment);
  console.log("methods:", methods);
  console.log("paymentMethod:", paymentMethod);
  console.log("summary:", summary);
  console.log("walletOnly:", walletOnly);

  useEffect(() => {
    if (!settings || walletOnly) return;

    if (!methods.length) return;

    const exists = methods.some((method) => method.id === paymentMethod);

    if (!exists) {
      setPaymentMethod(methods[0].id);
    }
  }, [settings, walletOnly, methods, paymentMethod, setPaymentMethod]);

  // Wallet covers entire order
  if (walletOnly) {
    return (
      <section className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <Wallet size={24} className="text-green-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-700">Wallet Payment</h2>

            <p className="mt-2 text-sm text-green-600">
              Your wallet balance covers the full order amount. No additional
              payment method is required.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // No payment methods available
  if (settings && methods.length === 0) {
    return (
      <section className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-red-700">Payment Unavailable</h2>

        <p className="mt-2 text-sm text-red-600">
          No payment methods are currently available. Please contact the store
          administrator.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>

        <p className="mt-1 text-sm text-gray-500">
          Select your preferred payment option.
        </p>
      </div>

      {/* Methods */}

      <div className="space-y-4">
        {methods.map((method) => {
          const Icon = method.icon;

          const selected = paymentMethod === method.id;

          return (
            <label
              key={method.id}
              className={`relative flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition-all duration-300 ${
                selected
                  ? "border-black bg-gray-50 shadow-md"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    selected
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {method.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {method.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {method.id === "CARD" && (
                  <Lock size={18} className="text-green-600" />
                )}

                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selected}
                  onChange={() => setPaymentMethod(method.id)}
                  className="h-5 w-5 accent-black"
                />
              </div>

              {selected && (
                <CheckCircle2
                  size={22}
                  className="absolute right-5 top-4 text-green-600"
                />
              )}
            </label>
          );
        })}
      </div>

      {/* Security */}

      {payment?.stripeEnabled && (
        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-start gap-3">
            <Lock size={20} className="mt-0.5 text-green-600" />

            <div>
              <p className="font-semibold text-green-700">Secure Checkout</p>

              <p className="mt-1 text-sm text-green-600">
                Card payments are securely processed by Stripe using
                industry-standard encryption. Your card details are never stored
                on our servers.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PaymentMethod;
