import axiosInstance from "./axios";


// Get Subscribers

export const getSubscribers = () =>
  axiosInstance.get("/admin/newsletter");

// Delete Subscriber

export const deleteSubscriber = (id) =>
  axiosInstance.delete(`/admin/newsletter/${id}`);