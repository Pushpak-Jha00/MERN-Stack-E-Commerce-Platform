import { Link } from "react-router-dom";
import {
  CalendarDays,
  ImageOff,
  Pencil,
  Percent,
  PackageSearch,
  Trash2,
  Tag,
} from "lucide-react";

import useOfferStore from "../../store/offer.store";

const OfferTable = ({ offers = [], loading }) => {
  const { removeOffer, updateOfferStatus } = useOfferStore();


  if (loading) {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex min-h-[400px] flex-col items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
            <Percent size={30} className="animate-pulse text-indigo-600" />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            Loading Offers
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Fetching promotional offers...
          </p>
        </div>
      </div>
    );
  }


  if (!offers.length) {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex min-h-[450px] flex-col items-center justify-center px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
            <PackageSearch size={40} />
          </div>

          <h3 className="mt-6 text-xl font-bold text-slate-900">
            No Offers Found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your promotional offer catalog is currently empty. Create your first
            offer to start giving customers exclusive discounts.
          </p>
        </div>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getOfferTypeStyle = (type) => {
    switch (type) {
      case "PRODUCT":
        return "bg-blue-50 text-blue-700 ring-blue-200";

      case "CATEGORY":
        return "bg-purple-50 text-purple-700 ring-purple-200";

      case "BRAND":
        return "bg-amber-50 text-amber-700 ring-amber-200";

      default:
        return "bg-slate-50 text-slate-700 ring-slate-200";
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Percent size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Promotional Offers
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage discounts and promotional campaigns.
            </p>
          </div>
        </div>

        <div className="self-start rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 sm:self-auto">
          {offers.length} {offers.length === 1 ? "Offer" : "Offers"}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[1100px] w-full">
          {/* Header */}

          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Offer
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Type
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Discount
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                Priority
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Duration
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* Body */}

          <tbody className="divide-y divide-slate-100">
            {offers.map((offer) => (
              <tr
                key={offer._id}
                className="group transition-colors duration-300 hover:bg-slate-50/80"
              >

                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    {/* Banner */}

                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      {offer.bannerImage?.url ? (
                        <img
                          src={offer.bannerImage.url}
                          alt={offer.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                          <ImageOff size={22} />
                        </div>
                      )}
                    </div>

                    {/* Title */}

                    <div className="min-w-0">
                      <h3 className="max-w-[240px] truncate font-semibold text-slate-900">
                        {offer.title}
                      </h3>

                      {offer.description && (
                        <p className="mt-1 max-w-[240px] truncate text-xs text-slate-400">
                          {offer.description}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${getOfferTypeStyle(
                      offer.offerType,
                    )}`}
                  >
                    <Tag size={13} />

                    {offer.offerType}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-700">
                    <Percent size={15} />

                    {offer.discountType === "PERCENTAGE"
                      ? `${offer.discountValue}% OFF`
                      : `₹${offer.discountValue} OFF`}
                  </div>
                </td>

                <td className="px-6 py-5 text-center">
                  <span className="inline-flex min-w-10 items-center justify-center rounded-lg bg-slate-100 px-2.5 py-1.5 text-sm font-semibold text-slate-700">
                    {offer.priority ?? 0}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-center">
                    <label
                      className="relative inline-flex cursor-pointer items-center"
                      title={
                        offer.isActive ? "Deactivate offer" : "Activate offer"
                      }
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(offer.isActive)}
                        onChange={(e) =>
                          updateOfferStatus(offer._id, e.target.checked)
                        }
                        className="peer sr-only"
                      />

                      <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors duration-300 peer-checked:bg-emerald-500 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-100" />

                      <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-300 peer-checked:translate-x-5" />
                    </label>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays size={14} />

                      <span>{formatDate(offer.startDate)}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <span className="ml-5">
                        → {formatDate(offer.endDate)}
                      </span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-3">
                    {/* Edit */}

                    <Link
                      to={`/offers/edit/${offer._id}`}
                      title="Edit Offer"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:shadow-md"
                    >
                      <Pencil size={18} />
                    </Link>

                    {/* Delete */}

                    <button
                      type="button"
                      onClick={() => removeOffer(offer._id)}
                      title="Delete Offer"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-md"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OfferTable;
