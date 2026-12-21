import { BadgePercent } from "lucide-react";

const ProductPrice = ({ mrp = 0, price = 0, discount = 0 }) => {
  const savedAmount = Math.max(mrp - price, 0);

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Price */}

      <div className="flex flex-wrap items-end gap-3">
        <span className="text-4xl font-bold tracking-tight text-gray-900">
          ₹{price.toLocaleString()}
        </span>

        {mrp > price && (
          <>
            <span className="text-lg text-gray-400 line-through">
              ₹{mrp.toLocaleString()}
            </span>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              {discount}% OFF
            </span>
          </>
        )}
      </div>

      {/* Savings */}

      {savedAmount > 0 && (
        <div className="mt-5 rounded-xl bg-green-50 p-4">
          <div className="flex items-center gap-2">
            <BadgePercent size={18} className="text-green-600" />

            <span className="font-semibold text-green-700">
              You Save ₹{savedAmount.toLocaleString()}
            </span>
          </div>

          <p className="mt-1 text-sm text-green-600">
            Inclusive of all discounts. Limited time offer.
          </p>
        </div>
      )}

      {/* Tax */}

      <p className="mt-5 text-sm text-gray-500">Inclusive of all taxes</p>
    </section>
  );
};

export default ProductPrice;
