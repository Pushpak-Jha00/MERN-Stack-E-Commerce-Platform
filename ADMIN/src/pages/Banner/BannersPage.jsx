import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Image, Loader2, Plus, Sparkles } from "lucide-react";

import BannerTable from "../../components/banner/BannerTable";

import useBannerStore from "../../store/banner.store";

const BannersPage = () => {
  const {
    banners = [],
    loading,
    fetchBanners,
    deleteBanner,
    toggleBannerStatus,
  } = useBannerStore();


  useEffect(() => {
    fetchBanners();
  }, [fetchBanners]);


  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this banner?",
    );

    if (!confirmed) return;

    await deleteBanner(id);
  };


  const handleToggleStatus = async (id, isActive) => {
    await toggleBannerStatus(id, isActive);
  };


  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
            <Loader2 size={32} className="animate-spin text-indigo-600" />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-slate-900">
            Loading Banners
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Fetching your promotional banners...
          </p>
        </div>
      </div>
    );
  }


  const activeBanners = banners.filter((banner) => banner.isActive).length;

  const inactiveBanners = banners.filter((banner) => !banner.isActive).length;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}

        <div className="flex items-center gap-5">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
            <Image size={30} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-white">
              <Sparkles size={11} />
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Banners
            </h1>

            <p className="mt-2 text-slate-500">
              Manage promotional banners displayed across your storefront.
            </p>
          </div>
        </div>

        {/* Create Banner */}

        <Link
          to="/banners/create"
          className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <Plus
            size={20}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
          Create Banner
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>


      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Banners
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {banners.length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Image size={22} />
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Promotional banners in your catalog
          </p>
        </div>

        {/* Active */}

        <div className="rounded-3xl border border-emerald-100 bg-emerald-50/50 p-6 shadow-sm">
          <p className="text-sm font-medium text-emerald-700">Active Banners</p>

          <h2 className="mt-2 text-3xl font-bold text-emerald-700">
            {activeBanners}
          </h2>

          <p className="mt-3 text-xs text-emerald-600">
            Currently visible on your storefront
          </p>
        </div>

        {/* Inactive */}

        <div className="rounded-3xl border border-rose-100 bg-rose-50/50 p-6 shadow-sm">
          <p className="text-sm font-medium text-rose-700">Inactive Banners</p>

          <h2 className="mt-2 text-3xl font-bold text-rose-700">
            {inactiveBanners}
          </h2>

          <p className="mt-3 text-xs text-rose-600">
            Disabled promotional banners
          </p>
        </div>
      </div>

      <BannerTable
        banners={banners}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
};

export default BannersPage;
