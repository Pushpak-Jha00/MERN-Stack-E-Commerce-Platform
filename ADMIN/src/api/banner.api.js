import axiosInstance from "./axios";

// ======================================
// Get All Banners
// ======================================

export const getBanners = async () => {
  const { data } = await axiosInstance.get("/admin/banners");
  return data;
};

// ======================================
// Get Banner By Id
// ======================================

export const getBannerById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/banners/${id}`);
  return data;
};

// ======================================
// Create Banner
// ======================================

export const createBanner = async (formData) => {
  const { data } = await axiosInstance.post("/admin/banners", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

// ======================================
// Update Banner
// ======================================

export const updateBanner = async (id, formData) => {
  const { data } = await axiosInstance.put(`/admin/banners/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

// ======================================
// Delete Banner
// ======================================

export const deleteBanner = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/banners/${id}`);
  return data;
};

// ======================================
// Toggle Banner Status
// ======================================

export const toggleBannerStatus = async (id, isActive) => {
  const { data } = await axiosInstance.patch(`/admin/banners/${id}/status`, {
    isActive,
  });

  return data;
};
