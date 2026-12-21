import axiosInstance from "./axios";

// ======================================
// Get Active Banners
// ======================================

export const getActiveBanners = async () => {
  const { data } = await axiosInstance.get("/banners");
  return data;
};
