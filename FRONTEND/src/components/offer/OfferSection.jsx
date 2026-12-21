import { useEffect } from "react";
import { Sparkles, Gift } from "lucide-react";

import OfferCard from "./OfferCard";
import OfferSkeleton from "./OfferSkeleton";

import useOfferStore from "../../store/offer.store";

const OfferSection = () => {
  const { offers = [], loading, fetchOffers } = useOfferStore();

  // ======================================
  // Fetch Active Offers
  // ======================================

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  // ======================================
  // Hide Section If No Offers
  // ======================================

  if (!loading && !offers.length) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-white py-24">
      {/* Background Decorations */}

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-red-100/40 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-pink-100/40 blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8">
        {/* ===========================
            Section Header
        ============================ */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2 shadow-sm">
            <Gift className="text-red-500" size={18} />

            <span className="text-sm font-semibold uppercase tracking-wide text-red-600">
              Limited Time Offers
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
            Exclusive Fashion Deals
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-orange-400" />

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Discover hand-picked deals on trending fashion collections. Upgrade
            your wardrobe with premium styles at unbeatable prices before these
            offers expire.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
            <Sparkles size={16} />
            New offers are updated regularly
          </div>
        </div>

        {/* ===========================
            Offers Grid
        ============================ */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <OfferSkeleton key={index} />
              ))
            : offers.map((offer) => (
                <OfferCard key={offer._id} offer={offer} />
              ))}
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
