import axiosInstance from "./axios";

export const getBrands = () =>
  axiosInstance.get("/brands");