import axiosInstance from "./axios";

// ======================================
// Get Active Offers
// ======================================

export const getActiveOffers = () =>
  axiosInstance.get("/offers");