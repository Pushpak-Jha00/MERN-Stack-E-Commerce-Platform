import axiosInstance from "./axios";

export const getAddresses = () =>
  axiosInstance.get("/address");

export const addAddress = (data) =>
  axiosInstance.post("/address", data);

export const updateAddress = (id, data) =>
  axiosInstance.put(`/address/${id}`, data);

export const deleteAddress = (id) =>
  axiosInstance.delete(`/address/${id}`);

export const setDefaultAddress = (id) =>
  axiosInstance.patch(`/address/${id}/default`);