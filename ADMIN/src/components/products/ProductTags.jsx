import {
  Plus,
  Trash2,
  Tags,
  RotateCcw,
  Star,
  CheckCircle2,
} from "lucide-react";
import { Controller, useFieldArray } from "react-hook-form";

const ProductTags = ({ control, register }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "tags",
  });

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Additional Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Configure product tags, replacement policy, and featured priority.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
          <Tags size={24} />
        </div>
      </div>

      <div className="space-y-8 p-6">
        {/* ======================================
            Product Tags
        ====================================== */}

        <div>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">Product Tags</h3>

              <p className="mt-1 text-sm text-slate-500">
                Highlight products using promotional tags.
              </p>
            </div>

            <button
              type="button"
              onClick={() => append("SALE")}
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Plus
                size={18}
                className="transition-transform duration-300 group-hover:rotate-90"
              />
              Add Tag
            </button>
          </div>

          {fields.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-slate-500">
              No tags added.
            </div>
          ) : (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-indigo-200 hover:bg-white"
                >
                  <select
                    {...register(`tags.${index}`)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  >
                    <option value="">Select Tag</option>
                    <option value="SALE">🔥 SALE</option>
                    <option value="FEATURED">⭐ FEATURED</option>
                    <option value="TRENDING">📈 TRENDING</option>
                    <option value="NEW_ARRIVAL">🆕 NEW ARRIVAL</option>
                    <option value="BEST_SELLER">🏆 BEST SELLER</option>
                    <option value="LIMITED_EDITION">💎 LIMITED EDITION</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ======================================
            Replacement Policy
        ====================================== */}

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="mb-5 flex items-center gap-3">
            <RotateCcw className="text-emerald-600" />

            <div>
              <h3 className="font-semibold text-slate-900">
                Replacement Policy
              </h3>

              <p className="text-sm text-slate-500">
                Allow customers to request replacements.
              </p>
            </div>
          </div>

          <Controller
            control={control}
            name="replacement.allowed"
            render={({ field }) => (
              <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <span className="font-medium text-slate-700">
                  Enable Replacement
                </span>

                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    className="peer sr-only"
                  />

                  <div className="peer h-7 w-12 rounded-full bg-slate-300 transition peer-checked:bg-indigo-600" />

                  <div className="absolute left-1 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
                </label>
              </div>
            )}
          />

          <Controller
            control={control}
            name="replacement.allowed"
            render={({ field }) =>
              field.value && (
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Replacement Days
                  </label>

                  <input
                    type="number"
                    min={1}
                    placeholder="e.g. 7"
                    {...register("replacement.days", {
                      valueAsNumber: true,
                    })}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              )
            }
          />
        </div>

        {/* ======================================
            Featured Order
        ====================================== */}

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="mb-5 flex items-center gap-3">
            <Star className="text-amber-500" />

            <div>
              <h3 className="font-semibold text-slate-900">
                Featured Priority
              </h3>

              <p className="text-sm text-slate-500">
                Lower numbers appear first in featured products.
              </p>
            </div>
          </div>

          <input
            type="number"
            min={0}
            placeholder="0"
            {...register("featuredOrder", {
              valueAsNumber: true,
            })}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
        </div>
      </div>

      {/* ======================================
          Footer
      ====================================== */}

      <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CheckCircle2 size={16} className="text-emerald-600" />
          Tags and featured priority improve product visibility and help
          customers discover products faster.
        </div>
      </div>
    </div>
  );
};

export default ProductTags;
