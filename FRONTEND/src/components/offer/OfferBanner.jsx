import { ArrowRight, BadgePercent } from "lucide-react";
import { Link } from "react-router-dom";
import getOfferLink from "../../utils/offerLink";

const OfferBanner = ({ offer }) => {
  if (!offer) return null;

  const discount =
    offer.discountType === "PERCENTAGE"
      ? `${offer.discountValue}% OFF`
      : `₹${offer.discountValue} OFF`;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-black">
          {/* Background */}

          <img
            src={offer.bannerImage?.url}
            alt={offer.title}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />

          {/* Overlay */}

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />

          {/* Content */}

          <div className="relative z-10 grid items-center gap-10 px-8 py-14 md:grid-cols-2 md:px-14">
            {/* Left */}

            <div className="space-y-6 text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2">
                <BadgePercent size={18} />

                <span className="font-semibold">Special Promotion</span>
              </div>

              <h2 className="text-4xl font-bold md:text-5xl">{offer.title}</h2>

              {offer.description && (
                <p className="max-w-xl text-lg leading-8 text-gray-200">
                  {offer.description}
                </p>
              )}

              <Link
                to={getOfferLink(offer)}
                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-black transition hover:bg-gray-100"
              >
                Shop Now
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right */}

            <div className="flex justify-center md:justify-end">
              <div className="rounded-full bg-red-600 px-10 py-10 text-center text-white shadow-2xl">
                <p className="text-lg font-medium">Save Up To</p>

                <h1 className="mt-2 text-5xl font-extrabold">{discount}</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferBanner;
