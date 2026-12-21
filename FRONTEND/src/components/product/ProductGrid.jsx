import { PackageSearch } from "lucide-react";

import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";

const ProductGrid = ({
  products = [],
  loading = false,
  title = "",
  skeletonCount = 8,
  showHeader = true,
  compactEmpty = false,
}) => {
  // Loading
  if (loading) {
    return (
      <section className="space-y-6">
        {title && showHeader && (
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {title}
          </h2>
        )}

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: skeletonCount }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      </section>
    );
  }

  // Empty State
  if (!products.length) {
    return (
      <section className="space-y-6">
        {title && showHeader && (
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        )}

        <div
          className={`flex flex-col items-center justify-center border border-dashed border-gray-300 bg-gray-50 px-5 text-center ${
            compactEmpty
              ? "min-h-[220px] rounded-2xl"
              : "min-h-[360px] rounded-3xl"
          }`}
        >
          <div className="mb-4 rounded-full bg-white p-4 shadow-sm">
            <PackageSearch size={36} className="text-gray-400" />
          </div>

          <h3 className="text-lg font-semibold text-gray-900">
            No Products Found
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            No products are currently available. Please check back later.
          </p>
        </div>
      </section>
    );
  }

  // Products
  return (
    <section className="space-y-6">
      {/* Header */}
      {showHeader && (
        <div className="flex flex-col gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {title && (
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                {title}
              </h2>
            )}

            <p className="mt-1 text-sm text-gray-500">
              Explore our latest collection.
            </p>
          </div>

          <span className="w-fit rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
            {products.length} {products.length === 1 ? "Product" : "Products"}
          </span>
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
