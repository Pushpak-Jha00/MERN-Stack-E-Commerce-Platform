import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  subscribeNewsletter,
  unsubscribeNewsletter,
} from "../api/newsletter.api";

const useNewsletterStore = create((set) => ({
  subscribing: false,

  // Subscribe

  subscribe: async (email) => {
    try {
      set({
        subscribing: true,
      });

      const { data } = await subscribeNewsletter({
        email,
      });

      toast.success(data.message);

      set({
        subscribing: false,
      });

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Subscription failed.",
      );

      set({
        subscribing: false,
      });

      return false;
    }
  },

  // Unsubscribe

  unsubscribe: async (email) => {
    try {
      const { data } = await unsubscribeNewsletter({
        email,
      });

      toast.success(data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to unsubscribe.",
      );
    }
  },
}));

export default useNewsletterStore;