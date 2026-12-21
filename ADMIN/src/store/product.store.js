import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  restoreProduct,
  getProductById
} from "../api/product.api";

const useProductStore = create((set, get) => ({
  products: [],
  selectedProduct: null,
  loading: false,

  fetchProducts: async () => {
    try {
      set({ loading: true });

      const res = await getProducts();

      set({
        products: res.products,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to load products");
    }
  },

  addProduct: async (formData) => {
    try {
      set({ loading: true });

      const res = await createProduct(formData);

      toast.success(res.message);

      await get().fetchProducts();

      return true;
    } catch (error) {
      console.log(error.response.data);
      toast.error(error.response?.data?.message || "Failed to create product");

      return false;
    } finally {
      set({ loading: false });
    }
  },

  editProduct: async (id, formData) => {
    try {
      set({ loading: true });

      const res = await updateProduct(id, formData);

      toast.success(res.message);

      await get().fetchProducts();

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update product");

      return false;
    } finally {
      set({ loading: false });
    }
  },

  removeProduct: async (id) => {
    try {
      const res = await deleteProduct(id);

      toast.success(res.message);

      await get().fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  },

  restoreDeletedProduct: async (id) => {
    try {
      const res = await restoreProduct(id);

      toast.success(res.message);

      await get().fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to restore product");
    }
  },

  fetchProductById: async (id) => {
  try {
    set({ loading: true });

    const res = await getProductById(id);

    set({
      selectedProduct: res.product,
      loading: false,
    });
  } catch (error) {
    set({ loading: false });

    toast.error(
      error.response?.data?.message ||
        "Failed to fetch product."
    );
  }
},
}));

export default useProductStore;
