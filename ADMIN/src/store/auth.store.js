import { create } from "zustand";
import toast from "react-hot-toast";

import { login, logout, getMe, refreshToken } from "../api/auth.api";

const useAuthStore = create((set) => ({
  user: null,
  loading: false,
  checkingAuth: true,

  login: async (credentials) => {
    try {
      set({ loading: true });

      const data = await login(credentials);

      const me = await getMe();

      // console.log("me->", me);
      

      if (me.user.role !== "SUPER_ADMIN") {
        await logout();

        toast.error("Access denied.");

        set({
          user: null,
          loading: false,
        });

        return {
          success: false,
        };
      }

      set({
        user: me.user,
        loading: false,
      });

      toast.success(data.message);

      return {
        success: true,
      };
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Login failed");

      return {
        success: false,
      };
    }
  },

  checkAuth: async () => {
    try {
      const me = await getMe();

      if (me.user.role !== "SUPER_ADMIN") {
        await logout();

        set({
          user: null,
          checkingAuth: false,
        });

        return;
      }

      set({
        user: me.user,
        checkingAuth: false,
      });
    } catch {
      try {
        await refreshToken();

        const me = await getMe();

        if (me.user.role !== "SUPER_ADMIN") {
          await logout();

          set({
            user: null,
            checkingAuth: false,
          });

          return;
        }

        set({
          user: me.user,
          checkingAuth: false,
        });
      } catch {
        set({
          user: null,
          checkingAuth: false,
        });
      }
    }
  },

  logout: async () => {
    try {
      await logout();
    } finally {
      set({
        user: null,
      });
    }
  },
}));

export default useAuthStore;
