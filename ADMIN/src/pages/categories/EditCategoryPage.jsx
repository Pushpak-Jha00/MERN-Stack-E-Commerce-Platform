import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";

import CategoryForm from "../../components/categories/CategoryForm";

import useCategoryStore from "../../store/category.store";

const EditCategoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { loading, selectedCategory, fetchCategoryById, editCategory } =
    useCategoryStore();

  useEffect(() => {
    if (id) {
      fetchCategoryById(id);
    }
  }, [id, fetchCategoryById]);

  const submitHandler = async (formData) => {
    const success = await editCategory(id, formData);

    if (success) {
      navigate("/categories", {
        replace: true,
      });
    }
  };

  if (loading || !selectedCategory) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <Loader2 size={36} className="mx-auto animate-spin text-indigo-600" />

          <h2 className="mt-4 font-semibold text-slate-900">
            Loading Category
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Fetching category information...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <CategoryForm
        initialData={selectedCategory}
        loading={loading}
        onSubmit={submitHandler}
      />
    </div>
  );
};

export default EditCategoryPage;
