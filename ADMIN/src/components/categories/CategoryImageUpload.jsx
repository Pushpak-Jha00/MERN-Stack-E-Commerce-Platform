import { useRef } from "react";
import {
  ImagePlus,
  Trash2,
  Image as ImageIcon,
  UploadCloud,
} from "lucide-react";

const CategoryImageUpload = ({ image, setImage }) => {
  const inputRef = useRef(null);


  const handleSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Remove previous blob URL
    if (image?.preview?.startsWith("blob:")) {
      URL.revokeObjectURL(image.preview);
    }

    setImage({
      file,
      preview: URL.createObjectURL(file),
      existing: false,
    });

    e.target.value = "";
  };


  const removeImage = () => {
    if (image?.preview?.startsWith("blob:")) {
      URL.revokeObjectURL(image.preview);
    }

    setImage(null);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Category Image</h2>

          <p className="mt-1 text-sm text-slate-500">
            Upload an attractive image to represent this category.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
          <ImageIcon size={24} />
        </div>
      </div>

      <div className="p-6">
        {!image ? (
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
                Upload Category Image
              </h3>

              {/* Description */}

              <p className="mt-2 text-center text-sm text-slate-500">
                Click here to browse and select an image.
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
            {/* Preview */}

            <div className="group relative h-56 w-56 shrink-0 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src={image.preview}
                alt="Category preview"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />

              {/* Remove */}

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-red-600"
                title="Remove image"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* Image Information */}

            <div className="space-y-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Image Selected
                </span>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Category image ready
                </h3>

                <p className="mt-1 max-w-md text-sm leading-6 text-slate-500">
                  This image will be displayed wherever the category is shown in
                  your store.
                </p>
              </div>

              {/* Change Image */}

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
              >
                <ImagePlus size={17} />
                Change Image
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
          a clear, high-quality square image with good lighting for the best
          appearance across your storefront.
        </p>
      </div>
    </div>
  );
};

export default CategoryImageUpload;
