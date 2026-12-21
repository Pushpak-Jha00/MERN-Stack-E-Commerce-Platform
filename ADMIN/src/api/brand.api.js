import api from "./axios";

export const getBrands = async () => {
  const { data } = await api.get("/brands/admin");
  return data;
};

export const getBrandById = async (id) => {
  const { data } = await api.get(`/brands/admin/${id}`);

  return data;
};

export const createBrand = async (formData) => {
  const { data } = await api.post("/brands", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

export const updateBrand = async (id, formData) => {
  const { data } = await api.put(`/brands/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

export const deleteBrand = async (id) => {
  const { data } = await api.delete(`/brands/${id}`);

  return data;
};

export const restoreBrand = async (id) => {
  const { data } = await api.put(`/brands/${id}/restore`);

  return data;
};
