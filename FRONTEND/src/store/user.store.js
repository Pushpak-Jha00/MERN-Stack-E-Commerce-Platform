import { create } from "zustand";
import { toast } from "react-hot-toast";

import { getProfile, updateProfile, updateAvatar } from "../api/user.api";

const useUserStore = create((set) => ({
  user: null,
  loading: false,

  fetchProfile: async () => {
    try {
      set({ loading: true });

      const { data } = await getProfile();

      set({
        user: data.user,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch profile.");
    } finally {
      set({ loading: false });
    }
  },

  updateUserProfile: async (formData) => {
    try {
      set({ loading: true });

      const { data } = await updateProfile(formData);

      set({
        user: data.user,
      });

      toast.success(data.message);
      return true
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed.");
    } finally {
      set({ loading: false });
    }
  },

  updateUserAvatar: async (file) => {
  try {
    set({ loading: true });

    const formData = new FormData();

    formData.append("avatar", file);

    const { data } = await updateAvatar(formData);

    set((state) => ({
      user: {
        ...state.user,
        avatar: data.avatar,
      },
    }));

    toast.success(data.message);
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Avatar upload failed."
    );
  } finally {
    set({ loading: false });
  }
},
}));

export default useUserStore;
