import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Save, X } from "lucide-react";
import { useForm } from "react-hook-form";

import BrandLogoUpload from "./BrandLogoUpload";

const BrandForm = ({ initialData = {}, loading, onSubmit }) => {
  const navigate = useNavigate();


  const [logo, setLogo] = useState(
    initialData.logo
      ? {
          preview: initialData.logo.url,
          existing: true,
        }
      : null,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: initialData.name || "",
    },
  });

  const submitHandler = (data) => {
    const formData = new FormData();

    formData.append("name", data.name.trim());

    if (logo?.file) {
      formData.append("logo", logo.file);
    }

    onSubmit(formData);
  };

  const isEditMode = Boolean(initialData._id);

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="mx-auto w-full max-w-5xl space-y-8"
    >

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
            <Building2 size={30} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {isEditMode ? "Edit Brand" : "Create Brand"}
              </h1>

              {isEditMode && (
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Editing
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-slate-500">
              {isEditMode
                ? "Update your brand information and logo."
                : "Create a new brand for your product catalog."}
            </p>
          </div>
        </div>

        {/* Header Actions */}

        <div className="flex flex-wrap items-center gap-3">
          {/* Cancel */}

          <button
            type="button"
            onClick={() => navigate(-1)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={18} />
            Cancel
          </button>

          {/* Save */}

          <button
            type="submit"
            disabled={loading}
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save
              size={18}
              className="transition-transform duration-300 group-hover:scale-110"
            />

            {loading ? "Saving..." : isEditMode ? "Update Brand" : "Save Brand"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Section Header */}

        <div className="flex items-center gap-4 border-b border-slate-100 p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Building2 size={21} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Brand Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add the basic information for your brand.
            </p>
          </div>
        </div>

        {/* Fields */}

        <div className="p-6">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Brand Name
          </label>

          <input
            {...register("name", {
              required: "Brand name is required",

              minLength: {
                value: 2,
                message: "Brand name must be at least 2 characters",
              },

              maxLength: {
                value: 50,
                message: "Brand name cannot exceed 50 characters",
              },
            })}
            placeholder="e.g. Nova Thread"
            className={`w-full rounded-2xl border bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
              errors.name
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-100"
            }`}
          />

          {errors.name && (
            <p className="mt-2 text-sm font-medium text-red-500">
              {errors.name.message}
            </p>
          )}

          <p className="mt-2 text-xs text-slate-400">
            Use a unique and recognizable name that customers can easily
            identify.
          </p>
        </div>
      </div>

      <BrandLogoUpload logo={logo} setLogo={setLogo} />

      {/* ======================================
          Bottom Action Bar
      ====================================== */}

      <div className="sticky bottom-6 z-20 flex flex-wrap items-center justify-end gap-3 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur">
        {/* Cancel */}

        <button
          type="button"
          onClick={() => navigate(-1)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X size={18} />
          Cancel
        </button>

        {/* Save */}

        <button
          type="submit"
          disabled={loading}
          className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save
            size={18}
            className="transition-transform duration-300 group-hover:scale-110"
          />

          {loading ? "Saving..." : isEditMode ? "Update Brand" : "Save Brand"}
        </button>
      </div>
    </form>
  );
};

export default BrandForm;
