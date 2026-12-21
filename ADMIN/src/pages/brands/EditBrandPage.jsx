import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";

import BrandForm from "../../components/brands/BrandForm";
import useBrandStore from "../../store/brand.store";

const EditBrandPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { loading, selectedBrand, fetchBrandById, editBrand } = useBrandStore();


  useEffect(() => {
    if (id) {
      fetchBrandById(id);
    }
  }, [id, fetchBrandById]);


  const submitHandler = async (formData) => {
    const success = await editBrand(id, formData);

    if (success) {
      navigate("/brands", {
        replace: true,
      });
    }
  };


  if (loading || !selectedBrand) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
            <Loader2 size={32} className="animate-spin text-indigo-600" />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-slate-900">
            Loading Brand
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Fetching brand information...
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto w-full max-w-5xl">
      <BrandForm
        initialData={selectedBrand}
        loading={loading}
        onSubmit={submitHandler}
      />
    </div>
  );
};

export default EditBrandPage;
