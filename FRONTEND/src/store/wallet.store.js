import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getWallet,
  getWalletTransactions,
} from "../api/wallet.api";

const useWalletStore = create((set) => ({
  wallet: null,
  transactions: [],
  loading: false,

  fetchWallet: async () => {
    try {
      set({ loading: true });

      const { data } = await getWallet();

      set({
        wallet: data.wallet,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to fetch wallet."
      );
    } finally {
      set({ loading: false });
    }
  },

  fetchTransactions: async () => {
    try {
      set({ loading: true });

      const { data } =
        await getWalletTransactions();

      set({
        transactions: data.transactions,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to fetch transactions."
      );
    } finally {
      set({ loading: false });
    }
  },
}));

export default useWalletStore;