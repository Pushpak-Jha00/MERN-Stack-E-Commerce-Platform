import { BadgeIndianRupee, Wallet } from "lucide-react";

const ProductPricing = ({ register, errors }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Pricing</h2>

          <p className="mt-1 text-sm text-slate-500">
            Set the product's maximum retail price and selling price.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Wallet size={24} />
        </div>
      </div>

      {/* ======================================
          Pricing Form
      ====================================== */}

      <div className="grid gap-6 p-6 md:grid-cols-2">
        {/* MRP */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <BadgeIndianRupee size={16} />
            Maximum Retail Price (MRP)
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
              ₹
            </span>

            <input
              type="number"
              {...register("mrp", {
                valueAsNumber: true,
              })}
              placeholder="0.00"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          {errors.mrp && (
            <p className="mt-2 text-sm text-red-500">{errors.mrp.message}</p>
          )}
        </div>

        {/* Selling Price */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <BadgeIndianRupee size={16} />
            Selling Price
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
              ₹
            </span>

            <input
              type="number"
              {...register("price", {
                valueAsNumber: true,
              })}
              placeholder="0.00"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          {errors.price && (
            <p className="mt-2 text-sm text-red-500">{errors.price.message}</p>
          )}
        </div>
      </div>

      {/* ======================================
          Pricing Tips
      ====================================== */}

      <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-700">Tip:</span> The selling
          price should generally be lower than the MRP to display discounts and
          improve customer conversions.
        </p>
      </div>
    </div>
  );
};

export default ProductPricing;
