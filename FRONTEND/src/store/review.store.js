import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview,
} from "../api/review.api";

const useReviewStore = create((set, get) => ({
  reviews: [],
  averageRating: 0,
  totalReviews: 0,
  loading: false,

  fetchReviews: async (productId) => {
    try {
      set({ loading: true });

      const { data } = await getProductReviews(productId);

      set({
        reviews: data.reviews,
        averageRating: data.averageRating,
        totalReviews: data.totalReviews,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch reviews.");
    } finally {
      set({ loading: false });
    }
  },

  addReview: async (productId, payload) => {
  try {
    const { data } = await createReview(payload);

    toast.success(data.message);

    await get().fetchReviews(productId);

    return data.review;
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to add review."
    );
  }
},

 editReview: async (productId, reviewId, payload) => {
  try {
    const { data } = await updateReview(reviewId, payload);

    toast.success(data.message);

    await get().fetchReviews(productId);

    return data.review;
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to update review."
    );
  }
},

 removeReview: async (productId, reviewId) => {
  try {
    const { data } = await deleteReview(reviewId);

    toast.success(data.message);

    await get().fetchReviews(productId);

    return data;
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to delete review."
    );
  }
},
}));

export default useReviewStore;
