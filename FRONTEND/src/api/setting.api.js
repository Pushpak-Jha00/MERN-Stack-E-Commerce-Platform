import axiosInstance from "./axios";

// Get Store Settings
export const getSettings = async () => {
  try {
    const response = await axiosInstance.get("/settings");

    // console.log("API SUCCESS:", response);

    return response;
  } catch (error) {
    // console.log("API ERROR:", error);
    // console.log("STATUS:", error.response?.status);
    // console.log("DATA:", error.response?.data);

    throw error;
  }
};
