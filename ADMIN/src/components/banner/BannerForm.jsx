import { useEffect, useState } from "react";

import BannerImageUpload from "./BannerImageUpload";
import BannerPreview from "./BannerPreview";

const BannerForm = ({
  initialValues = {},
  loading = false,
  onSubmit,
  onCancle,
}) => {
  // ======================================
  // Form State
  // ======================================

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [buttonText, setButtonText] = useState("");
  const [redirectUrl, setRedirectUrl] = useState("");

  const [displayOrder, setDisplayOrder] = useState(0);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [isActive, setIsActive] = useState(true);

  // Images

  const [image, setImage] = useState(null);
  const [mobileImage, setMobileImage] = useState(null);

  // Preview

  const [imagePreview, setImagePreview] = useState("");
  const [mobilePreview, setMobilePreview] = useState("");

  // ======================================
  // Load Existing Banner
  // ======================================

  useEffect(() => {
    if (!initialValues?._id) return;

    setTitle(initialValues.title || "");
    setSubtitle(initialValues.subtitle || "");
    setDescription(initialValues.description || "");
    setButtonText(initialValues.buttonText || "");
    setRedirectUrl(initialValues.redirectUrl || "");

    setDisplayOrder(initialValues.displayOrder || 0);

    setStartDate(
      initialValues.startDate ? initialValues.startDate.slice(0, 10) : "",
    );

    setEndDate(initialValues.endDate ? initialValues.endDate.slice(0, 10) : "");

    setIsActive(initialValues.isActive);

    setImagePreview(initialValues.image?.url || "");

    setMobilePreview(initialValues.mobileImage?.url || "");
  }, [initialValues]);

  // ======================================
  // Desktop Image
  // ======================================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setImagePreview(URL.createObjectURL(file));
  };

  // ======================================
  // Mobile Image
  // ======================================

  const handleMobileImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setMobileImage(file);

    setMobilePreview(URL.createObjectURL(file));
  };

  // ======================================
  // Remove Images
  // ======================================

  const removeImage = () => {
    setImage(null);
    setImagePreview("");
  };

  const removeMobileImage = () => {
    setMobileImage(null);
    setMobilePreview("");
  };

  // ======================================
  // Submit
  // ======================================

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("description", description);
    formData.append("buttonText", buttonText);
    formData.append("redirectUrl", redirectUrl);

    formData.append("displayOrder", displayOrder);

    formData.append("startDate", startDate);

    if (endDate) {
      formData.append("endDate", endDate);
    }

    formData.append("isActive", String(isActive));

    if (image) {
      formData.append("image", image);
    }

    if (mobileImage) {
      formData.append("mobileImage", mobileImage);
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
        {/* ====================================== */}
        {/* Left */}
        {/* ====================================== */}

        <div className="space-y-8">
          {/* Basic Information */}

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Banner Details
            </h2>

            <div className="grid gap-5">
              {/* Title */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summer Collection 2026"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                  required
                />
              </div>

              {/* Subtitle */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Subtitle
                </label>

                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Limited Time Offer"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                />
              </div>

              {/* Description */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your promotion..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                />
              </div>

              {/* Button */}

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Button Text
                  </label>

                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    placeholder="Shop Now"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Redirect URL
                  </label>

                  <input
                    type="text"
                    value={redirectUrl}
                    onChange={(e) => setRedirectUrl(e.target.value)}
                    placeholder="/shop"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Images */}

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Banner Images
            </h2>

            <div className="space-y-8">
              <BannerImageUpload
                label="Desktop Banner"
                required
                preview={imagePreview}
                onChange={handleImageChange}
                onRemove={removeImage}
              />

              <BannerImageUpload
                label="Mobile Banner"
                preview={mobilePreview}
                onChange={handleMobileImageChange}
                onRemove={removeMobileImage}
              />
            </div>
          </div>

          {/* Settings */}

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Display Settings
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Display Order
                </label>

                <input
                  type="number"
                  min="0"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                />
              </div>

              <div className="flex items-center gap-3 pt-8">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-5 w-5 accent-black"
                />

                <span className="font-medium">Active Banner</span>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Start Date
                </label>

                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  End Date
                </label>

                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* Right */}
        {/* ====================================== */}

        <div className="space-y-6 xl:sticky xl:top-6">
          <BannerPreview
            title={title}
            subtitle={subtitle}
            description={description}
            buttonText={buttonText}
            image={imagePreview}
          />
        </div>
      </div>

      {/* ====================================== */}
      {/* Footer */}
      {/* ====================================== */}

      <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
        <p className="text-sm text-gray-500">
          Fields marked with{" "}
          <span className="font-semibold text-red-500">*</span> are required.
        </p>

        <div className="flex w-full gap-3 sm:w-auto">
          <button
            type="reset"
            onClick={onCancle}
            className="flex-1 rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100 sm:flex-none"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex flex-1 items-center justify-center rounded-xl bg-black px-8 py-3 font-semibold text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-70 sm:flex-none"
          >
            {loading ? (
              <>
                <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Saving...
              </>
            ) : initialValues?._id ? (
              "Update Banner"
            ) : (
              "Create Banner"
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default BannerForm;
