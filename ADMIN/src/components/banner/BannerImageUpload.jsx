import {
  ImagePlus,
  X,
  UploadCloud,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";

const BannerImageUpload = ({
  label,
  required = false,
  preview,
  onChange,
  onRemove,
}) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">{label}</h2>

            {required && (
              <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200">
                Required
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Upload a high-quality banner image for your storefront.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <ImageIcon size={24} />
        </div>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      <div className="p-6">
        {preview ? (
          <div className="space-y-5">
            {/* Image Preview */}

            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src={preview}
                alt={label}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-80"
              />

              {/* Gradient */}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Selected Badge */}

              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-lg backdrop-blur">
                <CheckCircle2 size={14} />
                Image Selected
              </div>

              {/* Remove */}

              <button
                type="button"
                onClick={onRemove}
                title="Remove image"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-red-600"
              >
                <X size={18} />
              </button>
            </div>

            {/* Change Image */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">
                  Banner image ready
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  This image will be displayed on your storefront.
                </p>
              </div>

              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600">
                <ImagePlus size={17} />
                Change Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={onChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        ) : (
          /* ======================================
             Upload Area
          ====================================== */

          <label className="group flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-12 transition-all duration-300 hover:border-indigo-500 hover:bg-indigo-50">
            {/* Icon */}

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition-transform duration-300 group-hover:scale-110">
              <UploadCloud size={38} />
            </div>

            {/* Title */}

            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              Upload Banner Image
            </h3>

            {/* Description */}

            <p className="mt-2 text-center text-sm text-slate-500">
              Click here to browse and select your banner.
            </p>

            {/* Formats */}

            <p className="mt-2 text-xs text-slate-400">
              PNG, JPG or WEBP • Use a wide landscape image
            </p>

            {/* Input */}

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={onChange}
              className="hidden"
            />
          </label>
        )}
      </div>

      {/* ======================================
          Footer
      ====================================== */}

      <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
        <p className="text-xs leading-5 text-slate-500">
          <span className="font-semibold text-slate-700">Recommended:</span> Use
          a wide, high-resolution image so your banner looks sharp across
          desktop, tablet, and mobile screens.
        </p>
      </div>
    </div>
  );
};

export default BannerImageUpload;
