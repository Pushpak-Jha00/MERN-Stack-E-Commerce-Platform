import { create } from "zustand";
import { getCategories } from "../api/category.api";

const useCategoryStore = create((set) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true });

    try {
      const { data } = await getCategories();

      set({
        categories: data.categories,
      });
    } catch (error) {
      console.error(error);
    } finally {
      set({ loading: false });
    }
  },
}));

export default useCategoryStore;