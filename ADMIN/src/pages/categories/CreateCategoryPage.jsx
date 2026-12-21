import { useNavigate } from "react-router-dom";

import CategoryForm from "../../components/categories/CategoryForm.jsx";

import useCategoryStore from "../../store/category.store.js";

const CreateCategoryPage = () => {
  const navigate = useNavigate();

  const { addCategory, loading } = useCategoryStore();

  // ======================================
  // Submit Handler
  // ======================================

  const submitHandler = async (formData) => {
    const success = await addCategory(formData);

    if (success) {
      navigate("/categories", {
        replace: true,
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <CategoryForm loading={loading} onSubmit={submitHandler} />
    </div>
  );
};

export default CreateCategoryPage;
