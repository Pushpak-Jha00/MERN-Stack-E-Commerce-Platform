import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Package, PackagePlus } from "lucide-react";

import useProductStore from "../../store/product.store";

import ProductTable from "../../components/products/ProductTable";

const ProductsPage = () => {
  const {
    products,
    loading,
    fetchProducts,
    removeProduct,
    restoreDeletedProduct,
  } = useProductStore();

  // ======================================
  // Fetch Products
  // ======================================

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="space-y-8">
      {/* ======================================
          Page Header
      ====================================== */}

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
            <Package size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Products
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your product catalog, inventory, pricing, and availability
              from one place.
            </p>
          </div>
        </div>

        {/* Right */}

        <Link
          to="/products/create"
          className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          <PackagePlus
            size={20}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
          Add Product
        </Link>
      </div>

      {/* ======================================
          Products Table
      ====================================== */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex h-80 flex-col items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

            <p className="mt-5 text-sm font-medium text-slate-500">
              Loading products...
            </p>
          </div>
        ) : (
          <ProductTable
            products={products}
            onDelete={removeProduct}
            onRestore={restoreDeletedProduct}
          />
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
