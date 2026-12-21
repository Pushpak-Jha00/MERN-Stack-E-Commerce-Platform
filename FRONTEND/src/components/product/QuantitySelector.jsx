import { Minus, Plus, Package } from "lucide-react";

const QuantitySelector = ({ quantity, setQuantity, maxStock }) => {
  const increase = () => {
    if (quantity < maxStock) {
      setQuantity(quantity + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Quantity</h3>

        <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1">
          <Package size={16} className="text-gray-600" />

          <span className="text-sm font-medium text-gray-700">
            {maxStock} Available
          </span>
        </div>
      </div>

      {/* Quantity Controls */}

      <div className="flex w-fit items-center rounded-2xl border border-gray-300 bg-white shadow-sm">
        <button
          type="button"
          onClick={decrease}
          disabled={quantity <= 1}
          className="flex h-12 w-12 items-center justify-center rounded-l-2xl transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus size={18} />
        </button>

        <div className="flex h-12 w-16 items-center justify-center border-x border-gray-300">
          <span className="text-lg font-bold">{quantity}</span>
        </div>

        <button
          type="button"
          onClick={increase}
          disabled={quantity >= maxStock}
          className="flex h-12 w-12 items-center justify-center rounded-r-2xl transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Stock Status */}

      {maxStock <= 5 ? (
        <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
          <p className="text-sm font-medium text-orange-700">
            ⚠ Hurry! Only {maxStock} item
            {maxStock > 1 ? "s" : ""} left in stock.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3">
          <p className="text-sm font-medium text-green-700">
            ✓ Product is available for immediate delivery.
          </p>
        </div>
      )}
    </div>
  );
};

export default QuantitySelector;
