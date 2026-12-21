import { useEffect } from "react";

import useCategoryStore from "../../store/category.store";
import useProductStore from "../../store/product.store";

const CategoryFilter = () => {
  const { categories, fetchCategories } = useCategoryStore();

  const { filters, setFilters } = useProductStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <div className="rounded-lg border bg-white p-4">
      <h3 className="mb-4 text-lg font-semibold">
        Categories
      </h3>

      <select
        value={filters.category}
        onChange={(e) =>
          setFilters({
            category: e.target.value,
            page: 1,
          })
        }
        className="w-full rounded-lg border p-2 outline-none"
      >
        <option value="">All Categories</option>

        {categories.map((category) => (
          <option
            key={category._id}
            value={category._id}
          >
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;