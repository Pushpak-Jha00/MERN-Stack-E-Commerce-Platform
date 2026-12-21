import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import useProductStore from "../../store/product.store";
import ProductGrid from "../product/ProductGrid";

const FeaturedProducts = () => {
  const featuredProducts = useProductStore((state) => state.featuredProducts);

  const loading = useProductStore((state) => state.featuredLoading);

  const fetchFeaturedProducts = useProductStore(
    (state) => state.fetchFeaturedProducts,
  );

  useEffect(() => {
    fetchFeaturedProducts(8);
  }, [fetchFeaturedProducts]);

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      {/* Background */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-gray-100 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gray-200/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white">
              Featured Collection
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Trending This Season
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Discover our hand-picked collection of premium fashion pieces,
              loved by thousands of customers.
            </p>
          </div>

          <Link
            to="/shop"
            className="group inline-flex w-fit items-center gap-3 rounded-xl border border-black px-5 py-3 text-sm font-semibold transition-all duration-300 hover:bg-black hover:text-white"
          >
            View All Products
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Featured Products */}
        <ProductGrid
          products={featuredProducts}
          loading={loading}
          showHeader={false}
          skeletonCount={8}
          compactEmpty
        />
      </div>
    </section>
  );
};

export default FeaturedProducts;
