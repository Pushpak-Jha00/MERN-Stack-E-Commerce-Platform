import { create } from "zustand";
import { getBrands } from "../api/brand.api";

const useBrandStore = create((set) => ({
  brands: [],
  loading: false,

  fetchBrands: async () => {
    set({ loading: true });

    try {
      const { data } = await getBrands();

      set({
        brands: data.brands,
      });
    } catch (error) {
      console.error(error);
    } finally {
      set({ loading: false });
    }
  },
}));

export default useBrandStore;