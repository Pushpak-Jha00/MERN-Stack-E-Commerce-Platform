import { useEffect } from "react";
import { Controller } from "react-hook-form";
import { Package, FileText, Tags, Building2 } from "lucide-react";

import useCategoryStore from "../../store/category.store";
import useBrandStore from "../../store/brand.store";

const ProductBasicInfo = ({ control, register, errors }) => {
  const { categories, fetchCategories } = useCategoryStore();
  const { brands, fetchBrands } = useBrandStore();

  // ======================================
  // Fetch Categories & Brands
  // ======================================

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, [fetchCategories, fetchBrands]);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter the essential details about your product.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <Package size={24} />
        </div>
      </div>

      {/* ======================================
          Form
      ====================================== */}

      <div className="space-y-6 p-6">
        {/* Product Name */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Package size={16} />
            Product Name
          </label>

          <input
            {...register("name")}
            placeholder="Enter product name"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />

          {errors.name && (
            <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Description */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <FileText size={16} />
            Description
          </label>

          <textarea
            {...register("description")}
            rows={6}
            placeholder="Write a detailed product description..."
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />

          {errors.description && (
            <p className="mt-2 text-sm text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Category */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Tags size={16} />
            Category
          </label>

          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <select
                {...field}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          />

          {errors.category && (
            <p className="mt-2 text-sm text-red-500">
              {errors.category.message}
            </p>
          )}
        </div>

        {/* Brand */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Building2 size={16} />
            Brand
          </label>

          <Controller
            control={control}
            name="brand"
            render={({ field }) => (
              <select
                {...field}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              >
                <option value="">Select Brand</option>

                {brands.map((brand) => (
                  <option key={brand._id} value={brand._id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            )}
          />

          {errors.brand && (
            <p className="mt-2 text-sm text-red-500">{errors.brand.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductBasicInfo;
