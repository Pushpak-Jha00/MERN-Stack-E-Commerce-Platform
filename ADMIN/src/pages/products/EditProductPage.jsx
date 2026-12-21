import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Pencil, Package } from "lucide-react";

import ProductForm from "../../components/products/ProductForm";
import useProductStore from "../../store/product.store";

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { selectedProduct, loading, fetchProductById, editProduct } =
    useProductStore();

  useEffect(() => {
    if (id) {
      fetchProductById(id);
    }
  }, [id, fetchProductById]);

  // ======================================

  const submitHandler = async (formData) => {
    const success = await editProduct(id, formData);

    if (success) {
      navigate("/products");
    }
  };

  if (loading || !selectedProduct) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
            <Loader2 size={32} className="animate-spin text-indigo-600" />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-slate-900">
            Loading Product
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Fetching product information...
          </p>
        </div>
      </div>
    );
  }

  const defaultSizes = [
    { size: "S", stock: 0 },
    { size: "M", stock: 0 },
    { size: "L", stock: 0 },
    { size: "XL", stock: 0 },
    { size: "XXL", stock: 0 },
  ];

  const mergedSizes = defaultSizes.map((item) => {
    const existing = selectedProduct.sizes?.find(
      (size) => size.size === item.size,
    );

    return existing || item;
  });

  const productData = {
    ...selectedProduct,

    category: selectedProduct.category?._id || selectedProduct.category || "",

    brand: selectedProduct.brand?._id || selectedProduct.brand || "",

    sizes: mergedSizes,

    colors: selectedProduct.colors || [],

    tags: selectedProduct.tags || [],

    replacement: {
      allowed: selectedProduct.replacement?.allowed || false,

      days: selectedProduct.replacement?.days || 0,
    },

    featuredOrder: selectedProduct.featuredOrder || 0,
  };

  return (
    <div className="space-y-8">

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
            <Pencil size={30} />
          </div>

          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Edit Product
              </h1>

              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Editing
              </span>
            </div>

            <p className="mt-2 text-slate-500">
              Update product information, pricing, inventory, images, and other
              details.
            </p>
          </div>
        </div>

        {/* Back Button */}

        <button
          type="button"
          onClick={() => navigate("/products")}
          className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md"
        >
          <ArrowLeft
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Products
        </button>
      </div>

       <div className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        {/* Product Image */}

        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          {selectedProduct.images?.[0]?.url ? (
            <img
              src={selectedProduct.images[0].url}
              alt={selectedProduct.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <Package size={28} />
            </div>
          )}
        </div>

        {/* Product Details */}

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Product
          </p>

          <h2 className="mt-1 truncate text-xl font-bold text-slate-900">
            {selectedProduct.name}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {selectedProduct.category?.name && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {selectedProduct.category.name}
              </span>
            )}

            {selectedProduct.brand?.name && (
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                {selectedProduct.brand.name}
              </span>
            )}

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              ₹{selectedProduct.price?.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <ProductForm
        initialData={productData}
        loading={loading}
        onSubmit={submitHandler}
      />
    </div>
  );
};

export default EditProductPage;
