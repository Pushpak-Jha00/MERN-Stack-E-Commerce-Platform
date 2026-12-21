import { Palette, Plus, Trash2 } from "lucide-react";
import { useFieldArray } from "react-hook-form";

const ProductColors = ({ control, register }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "colors",
  });

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Product Colors</h2>

          <p className="mt-1 text-sm text-slate-500">
            Add available color options for this product.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            append({
              name: "",
              code: "#000000",
            })
          }
          className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <Plus
            size={18}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
          Add Color
        </button>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      <div className="space-y-5 p-6">
        {fields.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-14 text-center">
            <Palette size={48} className="mb-4 text-slate-300" />

            <h3 className="text-lg font-semibold text-slate-800">
              No Colors Added
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Add color variants to help customers choose their preferred style.
            </p>
          </div>
        ) : (
          fields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-indigo-200 hover:bg-white"
            >
              <div className="grid gap-4 lg:grid-cols-[1fr_140px_auto]">
                {/* Color Name */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Color Name
                  </label>

                  <input
                    {...register(`colors.${index}.name`)}
                    placeholder="e.g. Midnight Black"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />
                </div>

                {/* Color Picker */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Color
                  </label>

                  <input
                    type="color"
                    {...register(`colors.${index}.code`)}
                    className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                  />
                </div>

                {/* Delete */}

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductColors;
