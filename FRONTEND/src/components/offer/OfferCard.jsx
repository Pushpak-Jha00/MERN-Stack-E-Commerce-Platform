import { ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";

import getOfferLink from "../../utils/offerLink";

const OfferCard = ({ offer }) => {
  // ======================================
  // Discount Label
  // ======================================

  const discount =
    offer.discountType === "PERCENTAGE"
      ? `${offer.discountValue}% OFF`
      : `₹${offer.discountValue} OFF`;

  // ======================================
  // Banner Image
  // ======================================

  const bannerImage =
    offer.bannerImage?.url ||
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80";

  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      {/* ========================= Banner ========================= */}

      <div className="relative h-72 overflow-hidden">
        <img
          src={bannerImage}
          alt={offer.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Discount Badge */}

        <div className="absolute left-5 top-5 rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-4 py-2 text-sm font-bold tracking-wide text-white shadow-lg">
          {discount}
        </div>

        {/* Offer Type */}

        <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-gray-800 shadow backdrop-blur-md">
          <Tag size={14} />
          <span>{offer.offerType}</span>
        </div>

        {/* Bottom Content */}

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="line-clamp-2 text-2xl font-bold">
            {offer.title}
          </h3>
        </div>
      </div>

      {/* ========================= Content ========================= */}

      <div className="space-y-6 p-6">
        <p className="line-clamp-3 text-sm leading-7 text-gray-600">
          {offer.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
            Limited Time Offer
          </span>

          <Link
            to={getOfferLink(offer)}
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-600 hover:gap-3"
          >
            Shop Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;