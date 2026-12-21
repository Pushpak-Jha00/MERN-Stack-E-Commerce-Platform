import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getCart,
  addToCart,
  updateCartQuantity,
  removeCartItem,
  clearCart,
} from "../api/cart.api";

const useCartStore = create((set, get) => ({
  cart: {
    items: [],
  },

  summary: {
    subTotal: 0,
    totalItems: 0,
  },

  loading: false,
  addingToCart: false,
  updatingCart: false,

  fetchCart: async () => {
    set({ loading: true });

    try {
      const { data } = await getCart();

      set({
        cart: data.cart,
        summary: data.summary || {
          subTotal: 0,
          totalItems: 0,
        },
      });
    } catch (error) {
      console.error(error);
    } finally {
      set({ loading: false });
    }
  },

  addToCart: async (payload) => {
    set({ addingToCart: true });

    try {
      const { data } = await addToCart(payload);

      await get().fetchCart();

      toast.success(data.message || "Product added to cart.");

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add product.");

      return false;
    } finally {
      set({ addingToCart: false });
    }
  },

  updateItemQuantity: async (payload) => {
    set({ updatingCart: true });

    try {
      await updateCartQuantity(payload);
      await get().fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update cart.");
    } finally {
      set({ updatingCart: false });
    }
  },

  removeItem: async (payload) => {
    set({ updatingCart: true });

    try {
      await removeCartItem(payload);

      toast.success("Item removed from cart.");

      await get().fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to remove item.");
    } finally {
      set({ updatingCart: false });
    }
  },

  clearUserCart: async () => {
    set({ updatingCart: true });

    try {
      const { data } = await clearCart();

      toast.success(data.message);

      await get().fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to clear cart.");
    } finally {
      set({ updatingCart: false });
    }
  },

  resetCart: () => {
    set({
      cart: null,
      summary: null,
    });
  },
}));

export default useCartStore;
