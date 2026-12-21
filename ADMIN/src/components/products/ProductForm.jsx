import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { PackageCheck, Save, X } from "lucide-react";

import ProductImageUpload from "./ProductImageUpload";
import ProductBasicInfo from "./ProductBasicInfo";
import ProductPricing from "./ProductPricing";
import ProductSizes from "./ProductSizes";
import ProductColors from "./ProductColors";
import ProductTags from "./ProductTags";

const defaultValues = {
  name: "",
  description: "",

  category: "",
  brand: "",

  mrp: 0,
  price: 0,

  hasSizes: false,

  stock: 0,

  sizes: [
    { size: "S", stock: 0 },
    { size: "M", stock: 0 },
    { size: "L", stock: 0 },
    { size: "XL", stock: 0 },
    { size: "XXL", stock: 0 },
  ],

  colors: [],

  tags: [],

  replacement: {
    allowed: false,
    days: 0,
  },

  featuredOrder: 0,
};

const ProductForm = ({ initialData = defaultValues, onSubmit, loading }) => {
  const [images, setImages] = useState(
    initialData.images
      ? initialData.images.map((image) => ({
          preview: image.url,
          existing: true,
        }))
      : [],
  );

  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      ...defaultValues,
      ...initialData,
    },
  });

  // ======================================
  // Submit Product
  // ======================================

  const submitHandler = (data) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("description", data.description);

    formData.append("category", data.category);
    formData.append("brand", data.brand);

    formData.append("mrp", data.mrp);
    formData.append("price", data.price);

    formData.append("hasSizes", data.hasSizes);

    if (data.hasSizes) {
      formData.append("sizes", JSON.stringify(data.sizes));
    } else {
      formData.append("stock", data.stock);
    }

    formData.append("colors", JSON.stringify(data.colors.filter(Boolean)));

    formData.append("tags", JSON.stringify(data.tags.filter(Boolean)));

    formData.append("replacement", JSON.stringify(data.replacement));

    formData.append("featuredOrder", data.featuredOrder);

    images.forEach((image) => {
      if (!image.existing) {
        formData.append("images", image.file);
      }
    });

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-8">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
            <PackageCheck size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {initialData._id ? "Edit Product" : "Create Product"}
            </h1>

            <p className="mt-2 text-slate-500">
              Fill in the product details below to publish it in your store.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save
            size={20}
            className="transition-transform duration-300 group-hover:scale-110"
          />

          {loading ? "Saving..." : "Save Product"}
        </button>
      </div>

      {/* ======================================
          Product Images
      ====================================== */}

      <ProductImageUpload images={images} setImages={setImages} />

      {/* ======================================
          Basic Information
      ====================================== */}

      <ProductBasicInfo register={register} control={control} errors={errors} />

      {/* ======================================
          Pricing
      ====================================== */}

      <ProductPricing register={register} errors={errors} />

      {/* ======================================
          Sizes & Inventory
      ====================================== */}

      <ProductSizes
        register={register}
        control={control}
        watch={watch}
        errors={errors}
      />

      {/* ======================================
          Colors
      ====================================== */}

      <ProductColors control={control} register={register} />

      {/* ======================================
          Tags
      ====================================== */}

      <ProductTags control={control} register={register} />

      {/* ======================================
          Bottom Action Bar
      ====================================== */}

      <div className="sticky bottom-6 z-20 flex justify-end gap-4 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100"
        >
          <X size={18} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:opacity-60"
        >
          <Save
            size={20}
            className="transition-transform duration-300 group-hover:scale-110"
          />

          {loading ? "Saving Product..." : "Save Product"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
