import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import useOfferStore from "../../store/offer.store";
import useCategoryStore from "../../store/category.store";
import useBrandStore from "../../store/brand.store";
import useProductStore from "../../store/product.store";

const OfferForm = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const isEdit = Boolean(id);

  const {
    selectedOffer,
    fetchOfferById,
    addOffer,
    editOffer,
    clearSelectedOffer,
    submitting,
  } = useOfferStore();

  const { categories, fetchCategories } = useCategoryStore();

  const { brands, fetchBrands } = useBrandStore();

  const { products, fetchProducts } = useProductStore();

  // ======================================
  // Form State
  // ======================================

  const [formData, setFormData] = useState({
    title: "",

    slug: "",

    description: "",

    offerType: "STORE",

    discountType: "PERCENTAGE",

    discountValue: 10,

    maximumDiscount: 0,

    product: "",

    category: "",

    brand: "",

    startDate: "",

    endDate: "",

    priority: 1,

    isActive: true,
  });

  // ======================================
  // Initial Data
  // ======================================

  useEffect(() => {
    fetchCategories();

    fetchBrands();

    fetchProducts({
      limit: 100,
    });

    if (isEdit) {
      fetchOfferById(id);
    }

    return () => {
      clearSelectedOffer();
    };
  }, []);

  // ======================================
  // Populate Form
  // ======================================

  useEffect(() => {
    if (!selectedOffer) return;

    setFormData({
      title: selectedOffer.title || "",

      slug: selectedOffer.slug || "",

      description: selectedOffer.description || "",

      offerType: selectedOffer.offerType || "STORE",

      discountType: selectedOffer.discountType || "PERCENTAGE",

      discountValue: selectedOffer.discountValue || 0,

      maximumDiscount: selectedOffer.maximumDiscount || 0,

      product: selectedOffer.product?._id || "",

      category: selectedOffer.category?._id || "",

      brand: selectedOffer.brand?._id || "",

      startDate: selectedOffer.startDate?.split("T")[0] || "",

      endDate: selectedOffer.endDate?.split("T")[0] || "",

      priority: selectedOffer.priority || 1,

      isActive: selectedOffer.isActive,
    });
  }, [selectedOffer]);

  // ======================================
  // Handle Change
  // ======================================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,

      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ======================================
  // Submit
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    let success = false;

    if (isEdit) {
      success = await editOffer(id, formData);
    } else {
      success = await addOffer(formData);
    }

    if (success) {
      navigate("/offers");
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {isEdit ? "Edit Offer" : "Create Offer"}
        </h1>

        <p className="mt-2 text-gray-500">
          Create promotional offers for products, categories, brands, or your
          entire store.
        </p>
      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl bg-white p-8 shadow"
      >
        {/* Basic Information */}

        <div>
          <h2 className="mb-6 text-xl font-semibold">Basic Information</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Title */}

            <div>
              <label className="mb-2 block font-medium">Title</label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                required
              />
            </div>

            {/* Slug */}

            <div>
              <label className="mb-2 block font-medium">Slug</label>

              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                required
              />
            </div>
          </div>

          {/* Description */}

          <div className="mt-6">
            <label className="mb-2 block font-medium">Description</label>

            <textarea
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
            />
          </div>
        </div>

        {/* Discount */}

        <div>
          <h2 className="mb-6 text-xl font-semibold">Discount</h2>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Offer Type */}

            <div>
              <label className="mb-2 block font-medium">Offer Type</label>

              <select
                name="offerType"
                value={formData.offerType}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              >
                <option value="STORE">Store</option>

                <option value="PRODUCT">Product</option>

                <option value="CATEGORY">Category</option>

                <option value="BRAND">Brand</option>
              </select>
            </div>

            {/* Discount Type */}

            <div>
              <label className="mb-2 block font-medium">Discount Type</label>

              <select
                name="discountType"
                value={formData.discountType}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              >
                <option value="PERCENTAGE">Percentage</option>

                <option value="FIXED">Fixed Amount</option>
              </select>
            </div>

            {/* Discount Value */}

            <div>
              <label className="mb-2 block font-medium">Discount Value</label>

              <input
                type="number"
                name="discountValue"
                value={formData.discountValue}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                min={1}
              />
            </div>
          </div>

          {/* Maximum Discount */}

          <div className="mt-6 max-w-sm">
            <label className="mb-2 block font-medium">Maximum Discount</label>

            <input
              type="number"
              name="maximumDiscount"
              value={formData.maximumDiscount}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3"
              min={0}
            />
          </div>
        </div>

        {/* ====================================== */}
        {/* Offer Target */}
        {/* ====================================== */}

        <div>
          <h2 className="mb-6 text-xl font-semibold">Offer Target</h2>

          {formData.offerType === "PRODUCT" && (
            <div>
              <label className="mb-2 block font-medium">Product</label>

              <select
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                required
              >
                <option value="">Select Product</option>

                {products.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {formData.offerType === "CATEGORY" && (
            <div>
              <label className="mb-2 block font-medium">Category</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                required
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {formData.offerType === "BRAND" && (
            <div>
              <label className="mb-2 block font-medium">Brand</label>

              <select
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                required
              >
                <option value="">Select Brand</option>

                {brands.map((brand) => (
                  <option key={brand._id} value={brand._id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* ====================================== */}
        {/* Schedule */}
        {/* ====================================== */}

        <div>
          <h2 className="mb-6 text-xl font-semibold">Schedule</h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Start Date</label>

              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">End Date</label>

              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                required
              />
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* Settings */}
        {/* ====================================== */}

        <div>
          <h2 className="mb-6 text-xl font-semibold">Settings</h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Priority</label>

              <input
                type="number"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                min={1}
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div className="flex items-center gap-3 pt-9">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="h-5 w-5"
              />

              <label htmlFor="isActive" className="font-medium">
                Active Offer
              </label>
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* Actions */}
        {/* ====================================== */}

        <div className="flex justify-end gap-4 border-t pt-6">
          <button
            type="button"
            onClick={() => navigate("/offers")}
            className="rounded-xl border px-6 py-3 font-medium transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {submitting
              ? "Saving..."
              : isEdit
                ? "Update Offer"
                : "Create Offer"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default OfferForm;
