import { useNavigate } from "react-router-dom";

import BrandForm from "../../components/brands/BrandForm";

import useBrandStore from "../../store/brand.store";

const CreateBrandPage = () => {
  const navigate = useNavigate();

  const { loading, addBrand } = useBrandStore();

  const submitHandler = async (formData) => {
    const success = await addBrand(formData);

    if (success) {
      navigate("/brands", {
        replace: true,
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <BrandForm loading={loading} onSubmit={submitHandler} />
    </div>
  );
};

export default CreateBrandPage;
