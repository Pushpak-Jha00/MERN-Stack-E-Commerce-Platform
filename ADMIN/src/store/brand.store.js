import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
  restoreBrand,
} from "../api/brand.api";

const useBrandStore = create((set, get) => ({
  brands: [],
  selectedBrand: null,

  loading: false,

  // ===========================
  // Get All Brands
  // ===========================
  fetchBrands: async () => {
    try {
      set({ loading: true });

      const res = await getBrands();

      set({
        brands: res.brands,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch brands.");
    }
  },

  // ===========================
  // Get Single Brand
  // ===========================
  fetchBrandById: async (id) => {
    try {
      set({ loading: true });

      const res = await getBrandById(id);

      set({
        selectedBrand: res.brand,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch brand.");
    }
  },

  // ===========================
  // Create Brand
  // ===========================
  addBrand: async (formData) => {
    try {
      set({ loading: true });

      const res = await createBrand(formData);

      set((state) => ({
        brands: [res.brand, ...state.brands],
        loading: false,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to create brand.");

      return false;
    }
  },

  // ===========================
  // Update Brand
  // ===========================
  editBrand: async (id, formData) => {
    try {
      set({ loading: true });

      const res = await updateBrand(id, formData);

      set((state) => ({
        brands: state.brands.map((brand) =>
          brand._id === id ? res.brand : brand,
        ),

        selectedBrand: res.brand,

        loading: false,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to update brand.");

      return false;
    }
  },

  // ===========================
  // Delete Brand
  // ===========================
  removeBrand: async (id) => {
    try {
      const res = await deleteBrand(id);

      set((state) => ({
        brands: state.brands.map((brand) =>
          brand._id === id
            ? {
                ...brand,
                isActive: false,
              }
            : brand,
        ),
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete brand.");

      return false;
    }
  },

  // ===========================
  // Restore Brand
  // ===========================
  restoreDeletedBrand: async (id) => {
    try {
      const res = await restoreBrand(id);

      set((state) => ({
        brands: state.brands.map((brand) =>
          brand._id === id ? res.brand : brand,
        ),
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to restore brand.");

      return false;
    }
  },

  clearSelectedBrand: () => {
    set({
      selectedBrand: null,
    });
  },
}));

export default useBrandStore;
