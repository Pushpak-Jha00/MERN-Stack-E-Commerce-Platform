import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import BannerForm from "../../components/banner/BannerForm";

import useBannerStore from "../../store/banner.store";

const EditBannerPage = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const { banner, loading, updating, fetchBannerById, updateBanner } =
    useBannerStore();

  // ======================================
  // Load Banner
  // ======================================

  useEffect(() => {
    fetchBannerById(id);
  }, [id, fetchBannerById]);

  // ======================================
  // Submit
  // ======================================

  const handleSubmit = async (formData) => {
    const success = await updateBanner(id, formData);

    if (success) {
      navigate("/banners");
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-black" />

        <p className="mt-4 text-gray-500">Loading banner...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Banner</h1>

        <p className="mt-2 text-gray-500">Update your homepage banner.</p>
      </div>

      {/* Form */}

      <BannerForm
        initialValues={banner}
        loading={updating}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/banners")}
      />
    </div>
  );
};

export default EditBannerPage;
