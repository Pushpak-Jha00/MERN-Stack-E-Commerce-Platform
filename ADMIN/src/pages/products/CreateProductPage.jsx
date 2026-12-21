import { useNavigate } from "react-router-dom";

import ProductForm from "../../components/products/ProductForm";

import useProductStore from "../../store/product.store";

const CreateProductPage = () => {
  const navigate = useNavigate();

  const { addProduct, loading } = useProductStore();

  const submitHandler = async (formData) => {
    const success = await addProduct(formData);

    if (success) {
      navigate("/products", {
        replace: true,
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      <ProductForm loading={loading} onSubmit={submitHandler} />
    </div>
  );
};

export default CreateProductPage;
