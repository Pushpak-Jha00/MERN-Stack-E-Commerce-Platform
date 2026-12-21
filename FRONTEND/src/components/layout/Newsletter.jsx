import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

import useNewsletterStore from "../../store/newsletter.store";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const { subscribe, subscribing } = useNewsletterStore();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) return;

    const success = await subscribe(trimmedEmail);

    if (success) {
      setEmail("");
    }
  };

  return (
    <div>
      {/* Heading */}

      <h3 className="mb-4 text-lg font-bold text-gray-900">Stay Updated</h3>

      <p className="mb-6 text-sm leading-6 text-gray-600">
        Subscribe to receive exclusive offers, new arrivals, fashion trends, and
        special discounts directly in your inbox.
      </p>

      {/* Form */}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex overflow-hidden rounded-xl border border-gray-300 bg-white transition focus-within:border-black focus-within:ring-2 focus-within:ring-black/10">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400"
          />

          <button
            type="submit"
            disabled={subscribing}
            className="flex min-w-14 items-center justify-center bg-black px-5 text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
            aria-label="Subscribe"
          >
            {subscribing ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <Send size={18} />
            )}
          </button>
        </div>

        {/* Privacy */}

        <div className="flex items-start gap-2 text-xs leading-5 text-gray-500">
          <CheckCircle2 size={15} className="mt-0.5 text-green-600" />

          <p>
            By subscribing, you agree to receive promotional emails. You can
            unsubscribe at any time.
          </p>
        </div>
      </form>
    </div>
  );
};

export default Newsletter;
