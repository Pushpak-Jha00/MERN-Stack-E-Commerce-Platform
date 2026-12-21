import { useNavigate } from "react-router-dom";

import BannerForm from "../../components/banner/BannerForm";

import useBannerStore from "../../store/banner.store";

const CreateBannerPage = () => {
  const navigate = useNavigate();

  const { createBanner, creating } = useBannerStore();

  // ======================================
  // Submit
  // ======================================

  const handleSubmit = async (formData) => {
    const success = await createBanner(formData);

    if (success) {
      navigate("/banners");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create Banner</h1>

        <p className="mt-2 text-gray-500">Create a new homepage banner.</p>
      </div>

      {/* Form */}

      <BannerForm
        loading={creating}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/banners")}
      />
    </div>
  );
};

export default CreateBannerPage;
