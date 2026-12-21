import { PackageSearch } from "lucide-react";

import ProductRow from "./ProductRow";

const ProductTable = ({ products, onDelete, onRestore }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Product Catalog</h2>

          <p className="mt-1 text-sm text-slate-500">
            View, edit, and manage all products available in your store.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <PackageSearch size={24} />
        </div>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <PackageSearch size={60} className="mb-5 text-slate-300" />

          <h3 className="text-xl font-semibold text-slate-900">
            No Products Found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your product catalog is currently empty. Start by adding your first
            product to showcase it in your store.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            {/* ======================================
                Table Header
            ====================================== */}

            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Product
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Category
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Brand
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Price
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Stock
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            {/* ======================================
                Table Body
            ====================================== */}

            <tbody className="divide-y divide-slate-100 bg-white">
              {products.map((product) => (
                <ProductRow
                  key={product._id}
                  product={product}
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

export default ProductTable;
