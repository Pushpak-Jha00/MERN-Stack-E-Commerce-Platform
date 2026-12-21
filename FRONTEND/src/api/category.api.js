import axiosInstance from "./axios";

export const getCategories = () =>
  axiosInstance.get("/categories");