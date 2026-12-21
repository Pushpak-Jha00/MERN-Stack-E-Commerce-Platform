import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  clearWishlist,
} from "../api/wishlist.api";

const useWishlistStore = create((set, get) => ({
  wishlist: [],
  loading: false,

  fetchWishlist: async () => {
    try {
      set({ loading: true });

      const { data } = await getWishlist();

      set({
        wishlist: data.wishlist.items,
        loadiing: true
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch wishlist.");
    } finally {
      set({ loading: false });
    }
  },

  addProduct: async (productId) => {
    try {
      const { data } = await addToWishlist(productId);

      toast.success(data.message);

      await get().fetchWishlist();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add wishlist.");
    }
  },

  removeProduct: async (productId) => {
    try {
      const { data } = await removeFromWishlist(productId);

      toast.success(data.message);

      await get().fetchWishlist();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove wishlist.",
      );
    }
  },

  clearAll: async () => {
    try {
      const { data } = await clearWishlist();

      toast.success(data.message);

      set({
        wishlist: [],
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to clear wishlist.");
    }
  },
}));

export default useWishlistStore;
