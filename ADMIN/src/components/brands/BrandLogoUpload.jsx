import { useRef } from "react";
import { ImagePlus, Trash2, Building2, UploadCloud } from "lucide-react";

const BrandLogoUpload = ({ logo, setLogo }) => {
  const inputRef = useRef(null);

  const handleSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Revoke previous preview if it was a blob
    if (logo?.preview?.startsWith("blob:")) {
      URL.revokeObjectURL(logo.preview);
    }

    setLogo({
      file,
      preview: URL.createObjectURL(file),
      existing: false,
    });

    e.target.value = "";
  };

  const removeLogo = () => {
    if (logo?.preview?.startsWith("blob:")) {
      URL.revokeObjectURL(logo.preview);
    }

    setLogo(null);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Brand Logo</h2>

          <p className="mt-1 text-sm text-slate-500">
            Upload a clean and recognizable logo for your brand.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
          <Building2 size={24} />
        </div>
      </div>

      <div className="p-6">
        {!logo ? (
          <>
            {/* Upload Area */}

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="group flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-14 transition-all duration-300 hover:border-indigo-500 hover:bg-indigo-50"
            >
              {/* Icon */}

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition-transform duration-300 group-hover:scale-110">
                <UploadCloud size={38} />
              </div>

              {/* Title */}

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Upload Brand Logo
              </h3>

              {/* Description */}

              <p className="mt-2 text-center text-sm text-slate-500">
                Click here to browse and select your brand logo.
              </p>

              {/* Formats */}

              <p className="mt-2 text-xs text-slate-400">
                PNG, JPG or WEBP • Recommended 800 × 800px
              </p>
            </button>

            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={handleSelect}
            />
          </>
        ) : (

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Logo Preview */}

            <div className="group relative flex h-56 w-56 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
              <img
                src={logo.preview}
                alt="Brand logo preview"
                className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
              />

              {/* Remove */}

              <button
                type="button"
                onClick={removeLogo}
                title="Remove logo"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* Logo Information */}

            <div className="space-y-4">
              {/* Status */}

              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Logo Selected
              </span>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Brand logo ready
                </h3>

                <p className="mt-1 max-w-md text-sm leading-6 text-slate-500">
                  This logo will be displayed alongside your brand throughout
                  the admin panel and storefront.
                </p>
              </div>

              {/* Change Logo */}

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
              >
                <ImagePlus size={17} />
                Change Logo
              </button>

              <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handleSelect}
              />
            </div>
          </div>
        )}
      </div>


      <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
        <p className="text-xs leading-5 text-slate-500">
          <span className="font-semibold text-slate-700">Recommended:</span> Use
          a square logo with a transparent background when possible for the
          cleanest appearance across your store.
        </p>
      </div>
    </div>
  );
};

export default BrandLogoUpload;
