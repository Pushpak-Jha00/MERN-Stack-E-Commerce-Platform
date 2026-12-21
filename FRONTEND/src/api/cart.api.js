import axiosInstance from "./axios";

export const getCart = () => axiosInstance.get("/cart");

export const addToCart = (payload) => axiosInstance.post("/cart", payload);

export const updateCartQuantity = (payload) =>
  axiosInstance.put("/cart", payload);

export const removeCartItem = (payload) =>
  axiosInstance.delete("/cart/item", {
    data: payload,
  });

export const clearCart = () => axiosInstance.delete("/cart");
