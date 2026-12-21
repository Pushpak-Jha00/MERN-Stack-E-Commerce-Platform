import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flame } from "lucide-react";

import ProductGrid from "../product/ProductGrid";

import useProductStore from "../../store/product.store";

const BestSellers = () => {
  const { bestSellerProducts, loading, fetchBestSellerProducts } =
    useProductStore();

  // ======================================
  // Fetch Best Sellers
  // ======================================

  useEffect(() => {
    fetchBestSellerProducts(8);
  }, [fetchBestSellerProducts]);

  if (!loading && bestSellerProducts.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-gray-50 py-24">
      {/* Background */}

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-orange-100 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-red-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}

        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white">
              <Flame size={14} />
              Best Sellers
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-gray-900 lg:text-5xl">
              Customer Favorites
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Discover the products our customers love the most.
            </p>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 rounded-xl border border-black px-6 py-3 font-semibold transition-all duration-300 hover:bg-black hover:text-white"
          >
            View All Products
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Products */}

        <ProductGrid products={bestSellerProducts} loading={loading} />
      </div>
    </section>
  );
};

export default BestSellers;
