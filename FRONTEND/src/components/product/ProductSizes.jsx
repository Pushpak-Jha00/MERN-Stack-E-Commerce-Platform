import { Check, Ruler } from "lucide-react";

const ProductSizes = ({ sizes = [], selectedSize, setSelectedSize }) => {
  if (!sizes.length) return null;

  return (
    <div className="space-y-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Select Size</h3>

          {selectedSize && (
            <p className="mt-1 text-sm text-gray-500">
              Selected:
              <span className="ml-1 font-semibold text-black">
                {selectedSize}
              </span>
            </p>
          )}
        </div>

        <button
          type="button"
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
        >
          <Ruler size={16} />
          Size Guide
        </button>
      </div>

      {/* Size Grid */}

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {sizes.map((size) => {
          const outOfStock = size.stock <= 0;
          const selected = selectedSize === size.size;

          return (
            <button
              key={size.size}
              type="button"
              disabled={outOfStock}
              onClick={() => setSelectedSize(size.size)}
              className={`relative flex h-24 flex-col items-center justify-center rounded-xl border transition-all duration-200
              ${
                selected
                  ? "border-black bg-black text-white shadow-lg"
                  : outOfStock
                    ? "cursor-not-allowed border-gray-200 bg-gray-50 text-gray-400"
                    : "border-gray-300 bg-white hover:border-black hover:shadow-md"
              }`}
            >
              {/* Low Stock */}

              {!outOfStock && size.stock <= 3 && (
                <span className="absolute right-2 top-2 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                  Low
                </span>
              )}

              {/* Selected */}

              {selected && (
                <span className="absolute left-2 top-2 rounded-full bg-white p-1 text-black">
                  <Check size={12} />
                </span>
              )}

              <span className="text-lg font-bold">{size.size}</span>

              <span className="mt-1 text-xs">
                {outOfStock ? "Out of Stock" : `${size.stock} Left`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Size */}

      {selectedSize && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3">
          <Check size={18} className="text-green-600" />

          <span className="text-sm font-medium text-green-700">
            Size <strong>{selectedSize}</strong> selected
          </span>
        </div>
      )}
    </div>
  );
};

export default ProductSizes;
