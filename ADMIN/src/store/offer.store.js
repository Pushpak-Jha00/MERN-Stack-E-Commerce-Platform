import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getOffers,
  getOfferById,
  createOffer,
  updateOffer,
  deleteOffer,
  toggleOfferStatus,
} from "../api/offer.api";

const useOfferStore = create((set) => ({
  // ======================================
  // State
  // ======================================

  offers: [],

  selectedOffer: null,

  loading: false,

  submitting: false,

 
  // Get All Offers
 
  fetchOffers: async () => {
    try {
      set({
        loading: true,
      });

      const { data } = await getOffers();

      set({
        offers: data.offers,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
      });

      toast.error(
        error.response?.data?.message ||
          "Failed to load offers."
      );
    }
  },

  // Get Offer By Id


  fetchOfferById: async (id) => {
    try {
      set({
        loading: true,
      });

      const { data } = await getOfferById(id);

      set({
        selectedOffer: data.offer,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
      });

      toast.error(
        error.response?.data?.message ||
          "Failed to load offer."
      );
    }
  },


  // Create Offer


  addOffer: async (formData) => {
    try {
      set({
        submitting: true,
      });

      const { data } = await createOffer(formData);

      toast.success(data.message);

      set({
        submitting: false,
      });

      return true;
    } catch (error) {
      set({
        submitting: false,
      });

      toast.error(
        error.response?.data?.message ||
          "Failed to create offer."
      );

      return false;
    }
  },

  // Update Offer

  editOffer: async (id, formData) => {
    try {
      set({
        submitting: true,
      });

      const { data } = await updateOffer(id, formData);

      toast.success(data.message);

      set({
        submitting: false,
      });

      return true;
    } catch (error) {
      set({
        submitting: false,
      });

      toast.error(
        error.response?.data?.message ||
          "Failed to update offer."
      );

      return false;
    }
  },

  // Delete Offer


  removeOffer: async (id) => {
    try {
      const { data } = await deleteOffer(id);

      set((state) => ({
        offers: state.offers.filter(
          (offer) => offer._id !== id
        ),
      }));

      toast.success(data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete offer."
      );
    }
  },

  // Toggle Status


  updateOfferStatus: async (id, isActive) => {
    try {
      const { data } = await toggleOfferStatus(
        id,
        isActive,
      );

      set((state) => ({
        offers: state.offers.map((offer) =>
          offer._id === id
            ? {
                ...offer,
                isActive,
              }
            : offer,
        ),
      }));

      toast.success(data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update status."
      );
    }
  },

  // Reset

  clearSelectedOffer: () =>
    set({
      selectedOffer: null,
    }),
}));

export default useOfferStore;