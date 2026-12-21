import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FolderTree, Plus, Loader2, ArrowRight } from "lucide-react";

import useCategoryStore from "../../store/category.store";

import CategoryTable from "../../components/categories/CategoryTable";

const CategoriesPage = () => {
  const {
    categories,
    loading,
    fetchCategories,
    removeCategory,
    restoreDeletedCategory,
  } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
            <Loader2 size={32} className="animate-spin text-indigo-600" />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-slate-900">
            Loading Categories
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Fetching your product categories...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
            <FolderTree size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Categories
            </h1>

            <p className="mt-2 text-slate-500">
              Organize your product catalog with structured and easy-to-manage
              categories.
            </p>
          </div>
        </div>

        {/* Add Category */}

        <Link
          to="/categories/create"
          className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <Plus
            size={20}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
          Add Category
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Categories</p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {categories.length}
          </h2>

          <p className="mt-2 text-xs text-slate-400">
            Categories in your catalog
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-emerald-50/50 p-6 shadow-sm">
          <p className="text-sm font-medium text-emerald-700">
            Active Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-emerald-700">
            {categories.filter((category) => category.isActive).length}
          </h2>

          <p className="mt-2 text-xs text-emerald-600">
            Currently visible in your store
          </p>
        </div>

        <div className="rounded-3xl border border-rose-100 bg-rose-50/50 p-6 shadow-sm">
          <p className="text-sm font-medium text-rose-700">
            Inactive Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-rose-700">
            {categories.filter((category) => !category.isActive).length}
          </h2>

          <p className="mt-2 text-xs text-rose-600">
            Archived or disabled categories
          </p>
        </div>
      </div>


      <CategoryTable
        categories={categories}
        onDelete={removeCategory}
        onRestore={restoreDeletedCategory}
      />
    </div>
  );
};

export default CategoriesPage;
