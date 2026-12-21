import { Building2, PackageSearch } from "lucide-react";

import BrandRow from "./BrandRow";

const BrandTable = ({ brands = [], onDelete, onRestore }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Building2 size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Brand Catalog</h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all brands in your product catalog.
            </p>
          </div>
        </div>

        {/* Brand Count */}

        <div className="hidden rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 sm:block">
          {brands.length} {brands.length === 1 ? "Brand" : "Brands"}
        </div>
      </div>

      {/* ======================================
          Empty State
      ====================================== */}

      {brands.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
            <PackageSearch size={40} />
          </div>

          <h3 className="mt-6 text-xl font-bold text-slate-900">
            No Brands Found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your brand catalog is currently empty. Create your first brand to
            start organizing products by manufacturer or label.
          </p>
        </div>
      ) : (
        /* ======================================
           Brand Table
        ====================================== */

        <div className="overflow-x-auto">
          <table className="min-w-full">
            {/* Table Header */}

            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Brand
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
              {brands.map((brand) => (
                <BrandRow
                  key={brand._id}
                  brand={brand}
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

export default BrandTable;
