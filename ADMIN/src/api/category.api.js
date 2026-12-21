import api from "./axios";

export const getCategories = async () => {
  const { data } = await api.get("/categories/admin");
  return data;
};

export const createCategory = async (formData) => {
  const { data } = await api.post(
    "/categories",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

export const updateCategory = async (
  id,
  formData
) => {
  const { data } = await api.put(
    `/categories/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

export const deleteCategory = async (id) => {
  const { data } = await api.delete(
    `/categories/${id}`
  );

  return data;
};

export const restoreCategory = async (id) => {
  const { data } = await api.put(
    `/categories/${id}/restore`
  );

  return data;
};

export const getCategoryById = async (id) => {
  const { data } = await api.get(
    `/categories/admin/${id}`
  );

  return data;
};