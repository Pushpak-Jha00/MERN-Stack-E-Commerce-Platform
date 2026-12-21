import axiosInstance from "./axios";

// Get All Offers

export const getOffers = () =>
  axiosInstance.get("/admin/offers");

// Get Offer By Id

export const getOfferById = (id) =>
  axiosInstance.get(`/admin/offers/${id}`);

// Create Offer

export const createOffer = (data) =>
  axiosInstance.post("/admin/offers", data);

// Update Offer

export const updateOffer = (id, data) =>
  axiosInstance.put(`/admin/offers/${id}`, data);

// Delete Offer

export const deleteOffer = (id) =>
  axiosInstance.delete(`/admin/offers/${id}`);

// Toggle Status

export const toggleOfferStatus = (id, isActive) =>
  axiosInstance.patch(`/admin/offers/${id}/status`, {
    isActive,
  });