import axiosInstance from "./axios";

export const addToWishlist = (product) =>
  axiosInstance.post("/wishlist", { product });

export const getWishlist = () =>
  axiosInstance.get("/wishlist");

export const removeFromWishlist = (productId) =>
  axiosInstance.delete(`/wishlist/${productId}`);

export const clearWishlist = () =>
  axiosInstance.delete("/wishlist");