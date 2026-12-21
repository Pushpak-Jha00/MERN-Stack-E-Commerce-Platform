import axiosInstance from "./axios";

// Create Order (COD)
export const createOrder = (data) => axiosInstance.post("/orders", data);

// Get My Orders
export const getMyOrders = () => axiosInstance.get("/orders/my");

// Get Order Details
export const getOrderById = (orderId) =>
  axiosInstance.get(`/orders/${orderId}`);

// Cancel Order
export const cancelOrder = (orderId, data) =>
  axiosInstance.patch(`/orders/${orderId}/cancel`, data);

// Return Request
export const requestReturn = (orderId, data) =>
  axiosInstance.post(`/orders/${orderId}/return`, data);

// Replacement Request
export const requestReplacement = (orderId, data) =>
  axiosInstance.post(`/orders/${orderId}/replacement`, data);
