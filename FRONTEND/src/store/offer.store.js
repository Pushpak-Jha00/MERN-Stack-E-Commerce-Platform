import { create } from "zustand";
import { toast } from "react-hot-toast";

import { getActiveOffers } from "../api/offer.api";

const useOfferStore = create((set) => ({
  offers: [],

  loading: false,

  // ======================================
  // Fetch Active Offers
  // ======================================

  fetchOffers: async () => {
    try {
      set({
        loading: true,
      });

      const { data } = await getActiveOffers();

      set({
        offers: data.offers || [],
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
      });

      toast.error(error.response?.data?.message || "Failed to load offers.");
    }
  },
}));

export default useOfferStore;
