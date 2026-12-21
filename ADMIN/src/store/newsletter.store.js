import { create } from "zustand";
import { toast } from "react-hot-toast";

import { getSubscribers, deleteSubscriber } from "../api/newsletter.api";

const useNewsletterStore = create((set) => ({
  subscribers: [],

  loading: false,

  fetchSubscribers: async () => {
    try {
      set({
        loading: true,
      });

      const { data } = await getSubscribers();

      set({
        subscribers: data.subscribers,
        loading: false,
      });
    } catch (error) {
      console.error(error);

      set({
        loading: false,
      });
    }
  },

  removeSubscriber: async (id) => {
    try {
      const { data } = await deleteSubscriber(id);

      set((state) => ({
        subscribers: state.subscribers.filter((item) => item._id !== id),
      }));

      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed.");
    }
  },
}));

export default useNewsletterStore;
