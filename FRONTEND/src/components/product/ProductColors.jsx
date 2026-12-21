import { Check } from "lucide-react";

const ProductColors = ({ colors = [], selectedColor, setSelectedColor }) => {
  if (!colors.length) return null;

  return (
    <section className="space-y-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Color</h3>

        {selectedColor && (
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
            {selectedColor}
          </span>
        )}
      </div>

      {/* Colors */}

      <div className="flex flex-wrap gap-4">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name;

          return (
            <button
              key={color.code}
              type="button"
              title={color.name}
              aria-label={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`group relative flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 ${
                isSelected
                  ? "scale-110 ring-2 ring-black ring-offset-2"
                  : "hover:scale-105 hover:ring-2 hover:ring-gray-300 hover:ring-offset-2"
              }`}
            >
              <span
                className="h-11 w-11 rounded-full border border-gray-300 shadow-sm"
                style={{
                  backgroundColor: color.code,
                }}
              />

              {isSelected && (
                <span className="absolute flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-lg">
                  <Check size={14} className="text-black" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected */}

      {selectedColor && (
        <div className="flex items-center gap-3 rounded-xl border bg-gray-50 px-4 py-3">
          <span
            className="h-6 w-6 rounded-full border border-gray-300"
            style={{
              backgroundColor: colors.find((c) => c.name === selectedColor)
                ?.code,
            }}
          />

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Selected Color
            </p>

            <p className="font-medium text-gray-900">{selectedColor}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductColors;
