import axiosInstance from "./axios";

export const verifyPayment = (data) =>
  axiosInstance.post("/payments/verify", data);

export const completeWalletPayment = (data) =>
  axiosInstance.post("/payments/wallet/complete", data);
