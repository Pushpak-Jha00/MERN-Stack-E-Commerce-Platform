import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../api/address.api";

const useAddressStore = create((set, get) => ({
  addresses: [],
  selectedAddress: null,

  loading: false,

  fetchAddresses: async () => {
    set({ loading: true });

    try {
      const { data } = await getAddresses();

      const defaultAddress =
        data.addresses.find(
          (address) => address.isDefault
        ) || null;

      set({
        addresses: data.addresses,
        selectedAddress: defaultAddress,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to fetch addresses."
      );
    } finally {
      set({ loading: false });
    }
  },

  createAddress: async (payload) => {
    set({ loading: true });

    try {
      const { data } = await addAddress(payload);

      toast.success(data.message);

      await get().fetchAddresses();

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to add address."
      );

      return false;
    } finally {
      set({ loading: false });
    }
  },

  editAddress: async (id, payload) => {
    set({ loading: true });

    try {
      const { data } = await updateAddress(
        id,
        payload
      );

      toast.success(data.message);

      await get().fetchAddresses();

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update address."
      );

      return false;
    } finally {
      set({ loading: false });
    }
  },

  removeAddress: async (id) => {
    set({ loading: true });

    try {
      const { data } = await deleteAddress(id);

      toast.success(data.message);

      await get().fetchAddresses();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete address."
      );
    } finally {
      set({ loading: false });
    }
  },

  makeDefaultAddress: async (id) => {
    set({ loading: true });

    try {
      const { data } = await setDefaultAddress(id);

      toast.success(data.message);

      await get().fetchAddresses();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update default address."
      );
    } finally {
      set({ loading: false });
    }
  },

  selectAddress: (address) => {
    set({
      selectedAddress: address,
    });
  },
}));

export default useAddressStore;