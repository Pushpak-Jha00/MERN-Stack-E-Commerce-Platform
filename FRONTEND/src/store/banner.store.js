import { create } from "zustand";
import { toast } from "react-hot-toast";

import { getActiveBanners } from "../api/banner.api";

const useBannerStore = create((set) => ({
  banners: [],

  loading: false,

  // ======================================
  // Fetch Active Banners
  // ======================================

  fetchBanners: async () => {
    try {
      set({
        loading: true,
      });

      const data = await getActiveBanners();

      set({
        banners: data.banners,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
      });

      toast.error(error.response?.data?.message || "Failed to load banners.");
    }
  },
}));

export default useBannerStore;
