import { create } from "zustand";
import { toast } from "react-hot-toast";

import { getSettings, updateSettings } from "../api/setting.api";

const useSettingStore = create((set, get) => ({
  settings: null,

  logoFile: null,

  faviconFile: null,

  loading: false,

  // ======================================
  // Get Settings
  // ======================================
  fetchSettings: async () => {
    try {
      set({ loading: true });

      const res = await getSettings();

      set({
        settings: res.settings,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch settings.");
    }
  },

  // ======================================
  // Save Settings
  // ======================================
  saveSettings: async () => {
    try {
      set({ loading: true });

      const { settings, logoFile, faviconFile } = get();

      const formData = new FormData();

      formData.append("general", JSON.stringify(settings.general));

      formData.append("order", JSON.stringify(settings.order));

      formData.append("payment", JSON.stringify(settings.payment));

      formData.append("returns", JSON.stringify(settings.returns));

      formData.append("seo", JSON.stringify(settings.seo));

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      if (faviconFile) {
        formData.append("favicon", faviconFile);
      }

      const res = await updateSettings(formData);

      set({
        settings: res.settings,
        loading: false,

        logoFile: null,
        faviconFile: null,
      });

      toast.success(res.message);

      return true;
    } catch (error) {
      set({ loading: false });

      toast.error(
        error.response?.data?.message || "Failed to update settings.",
      );

      return false;
    }
  },

  // ======================================
  // Update One Section
  // ======================================
  updateSection: (section, values) => {
    set((state) => ({
      settings: {
        ...state.settings,
        [section]: {
          ...state.settings[section],
          ...values,
        },
      },
    }));
  },

  // ======================================
  // Reset
  // ======================================
  resetSettings: () => {
    set({
      settings: null,
    });
  },

  setLogoFile: (file) =>
    set({
      logoFile: file,
    }),

  setFaviconFile: (file) =>
    set({
      faviconFile: file,
    }),
}));

export default useSettingStore;
