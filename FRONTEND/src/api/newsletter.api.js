import axiosInstance from "./axios";

// Subscribe

export const subscribeNewsletter = (data) =>
  axiosInstance.post("/newsletter/subscribe", data);


// Unsubscribe

export const unsubscribeNewsletter = (data) =>
  axiosInstance.post("/newsletter/unsubscribe", data);