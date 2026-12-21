import { ArrowRight, Eye, Sparkles } from "lucide-react";

const BannerPreview = ({ title, subtitle, description, buttonText, image }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Preview Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Eye size={21} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Live Preview</h3>

            <p className="mt-1 text-sm text-slate-500">
              Preview how your banner will appear on the storefront.
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Live
        </div>
      </div>

      {/* ======================================
          Banner Preview
      ====================================== */}

      <div className="relative h-[460px] overflow-hidden bg-slate-900 sm:h-[500px]">
        {/* ======================================
            Background Image
        ====================================== */}

        {image ? (
          <img
            src={image}
            alt="Banner Preview"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-800 to-black" />
        )}

        {/* ======================================
            Image Overlay
        ====================================== */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* ======================================
            Decorative Glow
        ====================================== */}

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        {/* ======================================
            Content
        ====================================== */}

        <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-7 py-10 sm:px-12 lg:px-16">
          {/* Eyebrow */}

          {subtitle ? (
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-white/70" />

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/90 sm:text-sm">
                {subtitle}
              </p>

              <Sparkles size={15} className="text-white/80" />
            </div>
          ) : (
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Sparkles size={13} />
              Featured Collection
            </div>
          )}

          {/* Title */}

          <h2 className="max-w-xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title || "Your Banner Title"}
          </h2>

          {/* Description */}

          {description ? (
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
              {description}
            </p>
          ) : (
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              Add a compelling description to tell customers more about this
              campaign.
            </p>
          )}

          {/* CTA */}

          {buttonText ? (
            <button
              type="button"
              className="group mt-8 inline-flex w-fit items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100 hover:shadow-2xl"
            >
              {buttonText}

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight size={15} />
              </span>
            </button>
          ) : (
            <div className="mt-8 inline-flex w-fit items-center gap-3 rounded-2xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white/70 backdrop-blur-md">
              CTA Button
              <ArrowRight size={17} />
            </div>
          )}
        </div>

        {/* ======================================
            Bottom Preview Indicator
        ====================================== */}

        <div className="absolute bottom-5 right-6 z-20 hidden items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Homepage Preview
        </div>
      </div>

      {/* ======================================
          Preview Footer
      ====================================== */}

      <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          This preview updates automatically as you edit the banner.
        </p>

        <span className="text-xs font-medium text-slate-400">
          Responsive Hero Banner
        </span>
      </div>
    </div>
  );
};

export default BannerPreview;
