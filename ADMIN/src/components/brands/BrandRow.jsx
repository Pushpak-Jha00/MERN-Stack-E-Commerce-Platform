import { Link } from "react-router-dom";
import { Building2, Pencil, RotateCcw, Trash2 } from "lucide-react";

import BrandStatusBadge from "./BrandStatusBadge";

const BrandRow = ({ brand, onDelete, onRestore }) => {
  return (
    <tr className="border-b border-slate-100 transition-colors duration-300 hover:bg-slate-50">

      <td className="px-6 py-5">
        <div className="flex items-center gap-4">
          {/* Logo */}

          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            {brand.logo?.url ? (
              <img
                src={brand.logo.url}
                alt={brand.name}
                className="h-full w-full object-contain p-2 transition-transform duration-500 hover:scale-110"
              />
            ) : (
              <Building2 size={22} className="text-slate-400" />
            )}
          </div>

          {/* Brand Name */}

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900">
              {brand.name}
            </h3>

            <p className="mt-1 text-xs text-slate-400">Brand</p>
          </div>
        </div>
      </td>


      <td className="px-6 py-5">
        <BrandStatusBadge isActive={brand.isActive} />
      </td>

      <td className="px-6 py-5">
        <div className="flex items-center justify-center gap-3">
          {/* Edit */}

          <Link
            to={`/brands/${brand._id}/edit`}
            title="Edit Brand"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:shadow-md"
          >
            <Pencil size={18} />
          </Link>

          {/* Delete / Restore */}

          {brand.isActive ? (
            <button
              type="button"
              onClick={() => onDelete(brand._id)}
              title="Delete Brand"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-md"
            >
              <Trash2 size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onRestore(brand._id)}
              title="Restore Brand"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-all duration-300 hover:bg-emerald-600 hover:text-white hover:shadow-md"
            >
              <RotateCcw size={18} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default BrandRow;
