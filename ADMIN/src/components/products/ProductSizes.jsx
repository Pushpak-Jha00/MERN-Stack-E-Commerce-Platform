import { Controller } from "react-hook-form";
import { Boxes, Package, Ruler, CheckCircle2 } from "lucide-react";

const SIZE_OPTIONS = ["S", "M", "L", "XL", "XXL"];

const ProductSizes = ({ control, register, watch, errors }) => {
  const hasSizes = watch("hasSizes");

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Inventory</h2>

          <p className="mt-1 text-sm text-slate-500">
            Configure stock management for your product.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <Boxes size={24} />
        </div>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      <div className="space-y-8 p-6">
        {/* Multiple Sizes Toggle */}

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <h3 className="font-semibold text-slate-900">Multiple Sizes</h3>

            <p className="mt-1 text-sm text-slate-500">
              Enable this option if the product is available in multiple sizes.
            </p>
          </div>

          <Controller
            control={control}
            name="hasSizes"
            render={({ field }) => (
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  className="peer sr-only"
                />

                <div className="peer h-7 w-12 rounded-full bg-slate-300 transition-all peer-checked:bg-indigo-600" />

                <div className="absolute left-1 h-5 w-5 rounded-full bg-white transition-all peer-checked:translate-x-5" />
              </label>
            )}
          />
        </div>

        {/* ======================================
            Size Wise Inventory
        ====================================== */}

        {hasSizes ? (
          <div className="space-y-4">
            {SIZE_OPTIONS.map((size, index) => (
              <div
                key={size}
                className="grid items-end gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-indigo-200 hover:bg-white md:grid-cols-[160px_1fr]"
              >
                {/* Size */}

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Ruler size={16} />
                    Size
                  </label>

                  <input
                    readOnly
                    value={size}
                    {...register(`sizes.${index}.size`)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-center font-bold text-slate-700"
                  />
                </div>

                {/* Stock */}

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Package size={16} />
                    Available Stock
                  </label>

                  <input
                    type="number"
                    min={0}
                    placeholder="Enter stock quantity"
                    {...register(`sizes.${index}.stock`, {
                      valueAsNumber: true,
                    })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ======================================
              Single Stock
          ====================================== */

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Package size={16} />
              Available Stock
            </label>

            <input
              type="number"
              min={0}
              placeholder="Enter available stock"
              {...register("stock", {
                valueAsNumber: true,
              })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />

            {errors.stock && (
              <p className="mt-2 text-sm text-red-500">
                {errors.stock.message}
              </p>
            )}
          </div>
        )}
      </div>

      {/* ======================================
          Footer
      ====================================== */}

      <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CheckCircle2 size={16} className="text-emerald-600" />
          Keep your inventory updated to avoid overselling and improve customer
          satisfaction.
        </div>
      </div>
    </div>
  );
};

export default ProductSizes;
