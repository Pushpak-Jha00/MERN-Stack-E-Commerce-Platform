import { create } from "zustand";
import { toast } from "react-hot-toast";

import { getSettings } from "../api/setting.api";

const useSettingStore = create((set) => ({
  settings: null,

  loading: false,

  fetchSettings: async () => {
    try {
      set({
        loading: true,
      });

      const res = await getSettings();

      console.log("Settings API:", res);

      set({
        settings: res.data.settings,
        loading: false,
      });
    } catch (error) {
       console.log("STORE ERROR:", error);
      set({
        loading: false,
      });

      toast.error(error.response?.data?.message || "Failed to load settings.");
    }
  },
}));

export default useSettingStore;
