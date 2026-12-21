import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import useCategoryStore from "../../store/category.store";

import CategoryCard from "./CategoryCard";
import CategorySkeleton from "./CategorySkeleton";

const CategoryGrid = () => {
  const { categories, loading, fetchCategories } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <section className="relative overflow-hidden bg-gray-50 py-24">
      {/* Decorative Background */}

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-gray-200/40 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gray-300/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}

        <div className="mb-16 flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              Categories
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-gray-900 lg:text-5xl">
              Shop by Category
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Explore premium collections curated for every style, season, and
              occasion.
            </p>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 rounded-xl border border-black px-6 py-3 font-semibold transition-all duration-300 hover:bg-black hover:text-white"
          >
            View All
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Categories */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {loading
            ? [...Array(4)].map((_, index) => <CategorySkeleton key={index} />)
            : categories.map((category) => (
                <CategoryCard key={category._id} category={category} />
              ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
