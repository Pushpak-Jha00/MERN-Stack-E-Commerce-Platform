import { create } from "zustand";

import {
  getProducts,
  getProduct,
  getFeaturedProducts,
  getBestSellerProducts,
  getTopRatedProducts,
} from "../api/product.api";

const useProductStore = create((set) => ({
  // Products
  products: [],
  featuredProducts: [],
  bestSellerProducts: [],
  topRatedProducts: [],

  selectedProduct: null,

  // Loading States
  loading: false,
  productLoading: false,
  featuredLoading: false,
  bestSellerLoading: false,
  topRatedLoading: false,

  // Pagination
  pagination: {
    page: 1,
    limit: 12,
    totalProducts: 0,
    totalPages: 1,
  },

  // Filters
  filters: {
    search: "",
    category: "",
    brand: "",
    tag: "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
    page: 1,
    limit: 12,
  },

  // Update Filters
  setFilters: (newFilters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...newFilters,
      },
    })),

  // Reset Filters
  resetFilters: () =>
    set({
      filters: {
        search: "",
        category: "",
        brand: "",
        tag: "",
        minPrice: "",
        maxPrice: "",
        sort: "newest",
        page: 1,
        limit: 12,
      },
    }),

  // Fetch All Products
  fetchProducts: async (params = {}) => {
    set({ loading: true });

    try {
      const { data } = await getProducts(params);

      set({
        products: data.products || [],
        pagination: data.pagination,
      });
    } catch (error) {
      console.error("Fetch Products Error:", error);
    } finally {
      set({ loading: false });
    }
  },

  // Fetch Single Product
  fetchProduct: async (slug) => {
    set({ productLoading: true });

    try {
      const { data } = await getProduct(slug);

      set({
        selectedProduct: data.product,
      });
    } catch (error) {
      console.error("Fetch Product Error:", error);
      set({ selectedProduct: null });
    } finally {
      set({ productLoading: false });
    }
  },

  // Fetch Featured Products
  fetchFeaturedProducts: async (limit = 8) => {
    set({ featuredLoading: true });

    try {
      const { data } = await getFeaturedProducts(limit);

      set({
        featuredProducts: data.products || [],
      });
    } catch (error) {
      console.error("Featured Products Error:", error);
      set({ featuredProducts: [] });
    } finally {
      set({ featuredLoading: false });
    }
  },

  // Fetch Best Sellers
  fetchBestSellerProducts: async (limit = 8) => {
    set({ bestSellerLoading: true });

    try {
      const { data } = await getBestSellerProducts(limit);

      set({
        bestSellerProducts: data.products || [],
      });
    } catch (error) {
      console.error("Best Seller Products Error:", error);
      set({ bestSellerProducts: [] });
    } finally {
      set({ bestSellerLoading: false });
    }
  },

  // Fetch Top Rated Products
  fetchTopRatedProducts: async (limit = 8) => {
    set({ topRatedLoading: true });

    try {
      const { data } = await getTopRatedProducts(limit);

      set({
        topRatedProducts: data.products || [],
      });
    } catch (error) {
      console.error("Top Rated Products Error:", error);
      set({ topRatedProducts: [] });
    } finally {
      set({ topRatedLoading: false });
    }
  },
}));

export default useProductStore;
