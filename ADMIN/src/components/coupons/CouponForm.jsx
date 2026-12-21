import { useForm } from "react-hook-form";

const CouponForm = ({ initialData = {}, loading, onSubmit }) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      code: initialData.code || "",
      description: initialData.description || "",
      discountType: initialData.discountType || "PERCENTAGE",
      discountValue: initialData.discountValue || "",
      minimumOrderAmount: initialData.minimumOrderAmount || 0,
      maximumDiscount: initialData.maximumDiscount || 0,
      usageLimit: initialData.usageLimit || 0,
      perUserLimit: initialData.perUserLimit || 1,
      startDate: initialData.startDate
        ? initialData.startDate.slice(0, 10)
        : "",
      expiryDate: initialData.expiryDate
        ? initialData.expiryDate.slice(0, 10)
        : "",
    },
  });

  const discountType = watch("discountType");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Coupon Code */}
        <div>
          <label className="mb-2 block font-medium">Coupon Code</label>

          <input
            {...register("code", {
              required: "Coupon code is required",
            })}
            className="w-full rounded-lg border p-3"
          />

          {errors.code && (
            <p className="mt-1 text-sm text-red-500">{errors.code.message}</p>
          )}
        </div>

        {/* Discount Type */}
        <div>
          <label className="mb-2 block font-medium">Discount Type</label>

          <select
            {...register("discountType")}
            className="w-full rounded-lg border p-3"
          >
            <option value="PERCENTAGE">Percentage</option>

            <option value="FIXED">Fixed</option>
          </select>
        </div>

        {/* Discount Value */}
        <div>
          <label className="mb-2 block font-medium">Discount Value</label>

          <input
            type="number"
            {...register("discountValue", {
              required: true,
            })}
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Minimum Order */}
        <div>
          <label className="mb-2 block font-medium">Minimum Order Amount</label>

          <input
            type="number"
            {...register("minimumOrderAmount")}
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Maximum Discount */}
        {discountType === "PERCENTAGE" && (
          <div>
            <label className="mb-2 block font-medium">Maximum Discount</label>

            <input
              type="number"
              {...register("maximumDiscount")}
              className="w-full rounded-lg border p-3"
            />
          </div>
        )}

        {/* Usage Limit */}
        <div>
          <label className="mb-2 block font-medium">Usage Limit</label>

          <input
            type="number"
            {...register("usageLimit")}
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Per User Limit */}
        <div>
          <label className="mb-2 block font-medium">Per User Limit</label>

          <input
            type="number"
            {...register("perUserLimit")}
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Start Date */}
        <div>
          <label className="mb-2 block font-medium">Start Date</label>

          <input
            type="date"
            {...register("startDate", {
              required: true,
            })}
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Expiry Date */}
        <div>
          <label className="mb-2 block font-medium">Expiry Date</label>

          <input
            type="date"
            {...register("expiryDate", {
              required: true,
            })}
            className="w-full rounded-lg border p-3"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block font-medium">Description</label>

        <textarea
          rows={4}
          {...register("description")}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <button
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-6 py-3 text-white"
      >
        {loading ? "Saving..." : "Save Coupon"}
      </button>
    </form>
  );
};

export default CouponForm;
