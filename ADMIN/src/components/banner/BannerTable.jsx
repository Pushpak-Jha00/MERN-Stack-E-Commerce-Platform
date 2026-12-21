import { Link } from "react-router-dom";
import {
  CalendarDays,
  Image as ImageIcon,
  ImageOff,
  PackageSearch,
  Pencil,
  Power,
  PowerOff,
  Trash2,
} from "lucide-react";

import BannerStatusBadge from "./BannerStatusBadge";

const BannerTable = ({ banners = [], onDelete, onToggleStatus }) => {
  // ======================================
  // Empty State
  // ======================================

  if (!banners.length) {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex min-h-[450px] flex-col items-center justify-center px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
            <PackageSearch size={40} />
          </div>

          <h3 className="mt-6 text-xl font-bold text-slate-900">
            No Banners Found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your banner catalog is currently empty. Create your first homepage
            banner to start promoting your latest collections and offers.
          </p>
        </div>
      </div>
    );
  }

  // ======================================
  // Date Formatter
  // ======================================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Table Header
      ====================================== */}

      <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <ImageIcon size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Homepage Banners
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage banners displayed across your storefront.
            </p>
          </div>
        </div>

        {/* Banner Count */}

        <div className="self-start rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 sm:self-auto">
          {banners.length} {banners.length === 1 ? "Banner" : "Banners"}
        </div>
      </div>

      {/* ======================================
          Table
      ====================================== */}

      <div className="overflow-x-auto">
        <table className="min-w-[1050px] w-full">
          {/* ======================================
              Table Head
          ====================================== */}

          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Banner
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                Order
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                Schedule
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* ======================================
              Table Body
          ====================================== */}

          <tbody className="divide-y divide-slate-100">
            {banners.map((banner) => (
              <tr
                key={banner._id}
                className="group transition-colors duration-300 hover:bg-slate-50/80"
              >
                {/* ======================================
                    Banner
                ====================================== */}

                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    {/* Image */}

                    <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      {banner.image?.url ? (
                        <img
                          src={banner.image.url}
                          alt={banner.title || "Banner"}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                          <ImageOff size={22} />
                        </div>
                      )}
                    </div>

                    {/* Content */}

                    <div className="min-w-0">
                      <h3 className="max-w-[300px] truncate font-semibold text-slate-900">
                        {banner.title || "Untitled Banner"}
                      </h3>

                      {banner.subtitle ? (
                        <p className="mt-1 max-w-[300px] truncate text-xs text-slate-400">
                          {banner.subtitle}
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-slate-400">
                          Homepage Banner
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                {/* ======================================
                    Display Order
                ====================================== */}

                <td className="px-6 py-5 text-center">
                  <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-xl bg-slate-100 px-3 text-sm font-bold text-slate-700">
                    {banner.displayOrder ?? 0}
                  </span>
                </td>

                {/* ======================================
                    Status
                ====================================== */}

                <td className="px-6 py-5">
                  <BannerStatusBadge
                    isActive={banner.isActive}
                    startDate={banner.startDate}
                    endDate={banner.endDate}
                  />
                </td>

                {/* ======================================
                    Schedule
                ====================================== */}

                <td className="px-6 py-5">
                  <div className="space-y-2">
                    {/* Start */}

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays size={14} />

                      <span>{formatDate(banner.startDate)}</span>
                    </div>

                    {/* End */}

                    <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <span className="ml-5">
                        →{" "}
                        {banner.endDate
                          ? formatDate(banner.endDate)
                          : "No end date"}
                      </span>
                    </div>
                  </div>
                </td>

                {/* ======================================
                    Actions
                ====================================== */}

                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-3">
                    {/* Toggle */}

                    <button
                      type="button"
                      onClick={() =>
                        onToggleStatus(banner._id, !banner.isActive)
                      }
                      title={
                        banner.isActive
                          ? "Deactivate Banner"
                          : "Activate Banner"
                      }
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-md ${
                        banner.isActive
                          ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white"
                          : "bg-slate-100 text-slate-500 hover:bg-slate-700 hover:text-white"
                      }`}
                    >
                      {banner.isActive ? (
                        <Power size={18} />
                      ) : (
                        <PowerOff size={18} />
                      )}
                    </button>

                    {/* Edit */}

                    <Link
                      to={`/banners/${banner._id}/edit`}
                      title="Edit Banner"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 hover:scale-105 hover:bg-blue-600 hover:text-white hover:shadow-md"
                    >
                      <Pencil size={18} />
                    </Link>

                    {/* Delete */}

                    <button
                      type="button"
                      onClick={() => onDelete(banner._id)}
                      title="Delete Banner"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 hover:scale-105 hover:bg-red-600 hover:text-white hover:shadow-md"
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

      {/* ======================================
          Footer
      ====================================== */}

      <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
        <div className="flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {banners.length}
            </span>{" "}
            {banners.length === 1 ? "banner" : "banners"}
          </span>

          <span>Manage your storefront's promotional content</span>
        </div>
      </div>
    </div>
  );
};

export default BannerTable;
