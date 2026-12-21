import axiosInstance from "./axios";

export const getWallet = () =>
  axiosInstance.get("/wallet");

export const getWalletTransactions = () =>
  axiosInstance.get("/wallet/transactions");