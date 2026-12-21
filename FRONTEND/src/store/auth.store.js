
import { create } from "zustand";
import useCartStore from "./cart.store";

import {
  loginUser,
  registerUser,
  logoutUser,
  getCurrentUser,
} from "../api/auth.api";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,

  loading: false,
  checkingAuth: true,

  // =========================
  // LOGIN
  // =========================

  login: async (data) => {
    set({ loading: true });

    try {
      const response = await loginUser(data);

      set({
        user: response.data.user,
        isAuthenticated: true,
      });

      // Cart failure should not make login fail
      try {
        await useCartStore.getState().fetchCart();
      } catch (error) {
        console.error("Cart loading failed:", error);
      }

      return {
        success: true,
        message: response.data.message,
      };

    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed.",
      };

    } finally {
      set({ loading: false });
    }
  },

  // =========================
  // REGISTER
  // =========================

  register: async (data) => {
    set({ loading: true });

    try {
      const response = await registerUser(data);

      return {
        success: true,
        message: response.data.message,
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Registration failed.",
      };

    } finally {
      set({ loading: false });
    }
  },

  // =========================
  // CHECK AUTHENTICATION
  // =========================

  checkAuth: async () => {
    set({ checkingAuth: true });

    try {
      const response = await getCurrentUser();

      set({
        user: response.data.user,
        isAuthenticated: true,
      });

      // Load cart separately
      try {
        await useCartStore.getState().fetchCart();
      } catch (error) {
        console.error("Cart loading failed:", error);
      }

    } catch (error) {
      set({
        user: null,
        isAuthenticated: false,
      });

    } finally {
      set({ checkingAuth: false });
    }
  },

  // =========================
  // LOGOUT
  // =========================

  logout: async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout API failed:", error);
    }

    useCartStore.getState().resetCart();

    set({
      user: null,
      isAuthenticated: false,
      loading: false,
    });
  },
}));

export default useAuthStore;
