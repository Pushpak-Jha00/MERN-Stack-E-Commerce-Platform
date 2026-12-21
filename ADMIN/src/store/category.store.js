import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  restoreCategory,
  getCategoryById,
} from "../api/category.api";

const useCategoryStore = create((set, get) => ({
  categories: [],
  selectedCategory: null,
  loading: false,

  fetchCategories: async () => {
    try {
      set({ loading: true });

      const res = await getCategories();

      set({
        categories: res.categories,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(
        error.response?.data?.message || "Failed to fetch categories.",
      );
    }
  },

  addCategory: async (formData) => {
    try {
      set({ loading: true });

      const res = await createCategory(formData);

      toast.success(res.message);

      await get().fetchCategories();

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create category.",
      );

      return false;
    } finally {
      set({ loading: false });
    }
  },

  editCategory: async (id, formData) => {
    try {
      set({ loading: true });

      const res = await updateCategory(id, formData);

      toast.success(res.message);

      await get().fetchCategories();

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update category.",
      );

      return false;
    } finally {
      set({ loading: false });
    }
  },

  removeCategory: async (id) => {
    try {
      const res = await deleteCategory(id);

      toast.success(res.message);

      await get().fetchCategories();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete category.",
      );
    }
  },

  restoreDeletedCategory: async (id) => {
    try {
      const res = await restoreCategory(id);

      toast.success(res.message);

      await get().fetchCategories();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to restore category.",
      );
    }
  },

  fetchCategoryById: async (id) => {
    try {
      set({ loading: true });

      const res = await getCategoryById(id);

      set({
        selectedCategory: res.category,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch category.");
    }
  },
}));

export default useCategoryStore;
