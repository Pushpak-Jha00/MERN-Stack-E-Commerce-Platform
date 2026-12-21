import axiosInstance from "./axios";

export const getProducts = (params = {}) =>
  axiosInstance.get("/products", {
    params,
  });

export const getProduct = (slug) => axiosInstance.get(`/products/${slug}`);

export const getProductById = (id) => axiosInstance.get(`/products/id/${id}`);

export const getFeaturedProducts = (limit = 8) =>
  axiosInstance.get("/products/featured", {
    params: {
      limit,
    },
  });

export const getBestSellerProducts = (limit = 8) =>
  axiosInstance.get("/products/best-sellers", {
    params: {
      limit,
    },
  });

export const getTopRatedProducts = (limit = 8) =>
  axiosInstance.get("/products/top-rated", {
    params: {
      limit,
    },
  });
