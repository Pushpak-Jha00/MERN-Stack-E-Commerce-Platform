import { useRef } from "react";
import { ImagePlus, Trash2, Images } from "lucide-react";

const MAX_IMAGES = 8;

const ProductImageUpload = ({ images, setImages }) => {
  const inputRef = useRef(null);

  // ======================================
  // Select Images
  // ======================================

  const handleSelect = (e) => {
    const files = Array.from(e.target.files);

    if (!files.length) return;

    const remaining = MAX_IMAGES - images.length;

    const selected = files.slice(0, remaining);

    const previews = selected.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages([...images, ...previews]);

    e.target.value = "";
  };

  // ======================================
  // Remove Image
  // ======================================

  const removeImage = (index) => {
    if (!images[index].existing) {
      URL.revokeObjectURL(images[index].preview);
    }

    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Product Images</h2>

          <p className="mt-1 text-sm text-slate-500">
            Upload high-quality product images. The first image will be used as
            the primary product image.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <Images size={24} />
        </div>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      <div className="p-6">
        {/* Counter */}

        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">
            Uploaded Images
          </span>

          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            {images.length} / {MAX_IMAGES}
          </span>
        </div>

        {/* Upload Area */}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={images.length >= MAX_IMAGES}
          className="group flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-14 transition-all duration-300 hover:border-indigo-500 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition-transform duration-300 group-hover:scale-110">
            <ImagePlus size={38} />
          </div>

          <h3 className="mt-6 text-lg font-semibold text-slate-900">
            Upload Product Images
          </h3>

          <p className="mt-2 text-center text-sm text-slate-500">
            Drag & drop your images here or click to browse.
          </p>

          <p className="mt-1 text-xs text-slate-400">
            PNG, JPG, WEBP • Maximum {MAX_IMAGES} Images
          </p>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleSelect}
        />

        {/* Preview */}

        {images.length > 0 && (
          <>
            <div className="mt-8 mb-4">
              <h3 className="text-lg font-semibold text-slate-900">
                Image Preview
              </h3>

              <p className="text-sm text-slate-500">
                The first image will appear as the product thumbnail.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Main Image */}

                  <img
                    src={image.preview}
                    alt={`Product ${index + 1}`}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Primary Badge */}

                  {index === 0 && (
                    <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                      Primary
                    </span>
                  )}

                  {/* Remove */}

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-red-600"
                  >
                    <Trash2 size={18} />
                  </button>

                  {/* Footer */}

                  <div className="border-t border-slate-100 p-3">
                    <p className="truncate text-sm font-medium text-slate-700">
                      Image {index + 1}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductImageUpload;
