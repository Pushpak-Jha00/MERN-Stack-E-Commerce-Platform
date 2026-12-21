import axiosInstance from "./axios.js";

export const getProductReviews = (productId) =>
  axiosInstance.get(`/reviews/product/${productId}`);

export const createReview = (data) => axiosInstance.post("/reviews", data);

export const updateReview = (reviewId, data) =>
  axiosInstance.put(`/reviews/${reviewId}`, data);

export const deleteReview = (reviewId) =>
  axiosInstance.delete(`/reviews/${reviewId}`);
