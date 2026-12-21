import { FolderTree, PackageSearch } from "lucide-react";

import CategoryRow from "./CategoryRow";

const CategoryTable = ({ categories = [], onDelete, onRestore }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <FolderTree size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Category Catalog
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all categories in your product catalog.
            </p>
          </div>
        </div>

        {/* Category Count */}

        <div className="hidden rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 sm:block">
          {categories.length}{" "}
          {categories.length === 1 ? "Category" : "Categories"}
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
            <PackageSearch size={40} />
          </div>

          <h3 className="mt-6 text-xl font-bold text-slate-900">
            No Categories Found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your category catalog is currently empty. Create your first category
            to start organizing your products.
          </p>
        </div>
      ) : (

        <div className="overflow-x-auto">
          <table className="min-w-full">
            {/* Table Header */}

            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Category
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}

            <tbody className="divide-y divide-slate-100 bg-white">
              {categories.map((category) => (
                <CategoryRow
                  key={category._id}
                  category={category}
                  onDelete={onDelete}
                  onRestore={onRestore}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CategoryTable;
