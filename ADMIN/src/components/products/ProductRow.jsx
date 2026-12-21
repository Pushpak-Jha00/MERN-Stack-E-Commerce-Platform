import { Link } from "react-router-dom";
import { Pencil, RotateCcw, Trash2, Package } from "lucide-react";

import ProductStatusBadge from "./ProductStatusBadge";

const ProductRow = ({ product, onDelete, onRestore }) => {
  return (
    <tr className="border-b border-slate-100 transition-colors duration-300 hover:bg-slate-50">
      {/* ======================================
          Product
      ====================================== */}

      <td className="px-6 py-5">
        <div className="flex items-center gap-4">
          <img
            src={product.images?.[0]?.url || product.image}
            alt={product.name}
            className="h-14 w-14 rounded-xl border border-slate-200 object-cover"
          />

          <div>
            <h3 className="font-semibold text-slate-900">{product.name}</h3>

            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
              <Package size={13} />
              Product
            </p>
          </div>
        </div>
      </td>

      {/* ======================================
          Category
      ====================================== */}

      <td className="px-6 py-5">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
          {product.category?.name}
        </span>
      </td>

      {/* ======================================
          Brand
      ====================================== */}

      <td className="px-6 py-5 font-medium text-slate-700">
        {product.brand?.name}
      </td>

      {/* ======================================
          Price
      ====================================== */}

      <td className="px-6 py-5">
        <span className="font-bold text-emerald-600">
          ₹{product.price.toLocaleString()}
        </span>
      </td>

      {/* ======================================
          Stock
      ====================================== */}

      <td className="px-6 py-5">
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            product.stock <= 10
              ? "bg-red-100 text-red-600"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {product.stock} in stock
        </span>
      </td>

      {/* ======================================
          Status
      ====================================== */}

      <td className="px-6 py-5">
        <ProductStatusBadge isActive={product.isActive} />
      </td>

      {/* ======================================
          Actions
      ====================================== */}

      <td className="px-6 py-5">
        <div className="flex items-center gap-3">
          {/* Edit */}

          <Link
            to={`/products/${product._id}/edit`}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white"
            title="Edit Product"
          >
            <Pencil size={18} />
          </Link>

          {/* Delete / Restore */}

          {product.isActive ? (
            <button
              onClick={() => onDelete(product._id)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white"
              title="Delete Product"
            >
              <Trash2 size={18} />
            </button>
          ) : (
            <button
              onClick={() => onRestore(product._id)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-all duration-300 hover:bg-emerald-600 hover:text-white"
              title="Restore Product"
            >
              <RotateCcw size={18} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default ProductRow;
