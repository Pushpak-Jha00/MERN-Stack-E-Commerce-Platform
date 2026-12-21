import { Link } from "react-router-dom";
import { FolderTree, Pencil, RotateCcw, Trash2 } from "lucide-react";

import CategoryStatusBadge from "./CategoryStatusBadge";

const CategoryRow = ({ category, onDelete, onRestore }) => {
  return (
    <tr className="border-b border-slate-100 transition-colors duration-300 hover:bg-slate-50">

      <td className="px-6 py-5">
        <div className="flex items-center gap-4">
          {/* Category Image */}

          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            {category.image?.url ? (
              <img
                src={category.image.url}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-400">
                <FolderTree size={22} />
              </div>
            )}
          </div>

          {/* Name */}

          <div>
            <h3 className="font-semibold text-slate-900">{category.name}</h3>

            <p className="mt-1 text-xs text-slate-400">Category</p>
          </div>
        </div>
      </td>


      <td className="px-6 py-5">
        <CategoryStatusBadge isActive={category.isActive} />
      </td>



      <td className="px-6 py-5">
        <div className="flex items-center justify-center gap-3">
          {/* Edit */}

          <Link
            to={`/categories/${category._id}/edit`}
            title="Edit Category"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:shadow-md"
          >
            <Pencil size={18} />
          </Link>

          {/* Delete / Restore */}

          {category.isActive ? (
            <button
              type="button"
              onClick={() => onDelete(category._id)}
              title="Delete Category"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-md"
            >
              <Trash2 size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onRestore(category._id)}
              title="Restore Category"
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

export default CategoryRow;
