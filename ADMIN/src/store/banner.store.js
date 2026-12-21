import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner,
  toggleBannerStatus,
} from "../api/banner.api";

const useBannerStore = create((set, get) => ({
  banners: [],

  banner: null,

  loading: false,

  creating: false,

  updating: false,

  // ======================================
  // Get All Banners
  // ======================================

  fetchBanners: async () => {
    try {
      set({
        loading: true,
      });

      const res = await getBanners();

      set({
        banners: res.banners,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
      });

      toast.error(error.response?.data?.message || "Failed to load banners.");
    }
  },

  // ======================================
  // Get Banner By Id
  // ======================================

  fetchBannerById: async (id) => {
    try {
      set({
        loading: true,
      });

      const res = await getBannerById(id);

      set({
        banner: res.banner,
        loading: false,
      });

      return res.banner;
    } catch (error) {
      set({
        loading: false,
      });

      toast.error(error.response?.data?.message || "Failed to load banner.");

      return null;
    }
  },

  // ======================================
  // Create Banner
  // ======================================

  createBanner: async (data) => {
    try {
      set({
        creating: true,
      });

      const res = await createBanner(data);

      toast.success(res.message);

      set({
        creating: false,
      });

      get().fetchBanners();

      return true;
    } catch (error) {
      set({
        creating: false,
      });

      toast.error(error.response?.data?.message || "Failed to create banner.");

      return false;
    }
  },

  // ======================================
  // Update Banner
  // ======================================

  updateBanner: async (id, data) => {
    try {
      set({
        updating: true,
      });

      const res = await updateBanner(id, data);

      toast.success(res.message);

      set({
        updating: false,
      });

      get().fetchBanners();

      return true;
    } catch (error) {
      set({
        updating: false,
      });

      toast.error(error.response?.data?.message || "Failed to update banner.");

      return false;
    }
  },

  // ======================================
  // Delete Banner
  // ======================================

  deleteBanner: async (id) => {
    try {
      const res = await deleteBanner(id);

      toast.success(res.message);

      set({
        banners: get().banners.filter((banner) => banner._id !== id),
      });

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete banner.");

      return false;
    }
  },

  // ======================================
  // Toggle Banner Status
  // ======================================

  toggleBannerStatus: async (id, isActive) => {
    try {
      const res = await toggleBannerStatus(id, isActive);

      toast.success(res.message);

      set({
        banners: get().banners.map((banner) =>
          banner._id === id
            ? {
                ...banner,
                isActive,
              }
            : banner,
        ),
      });

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update banner status.",
      );

      return false;
    }
  },
}));

export default useBannerStore;
