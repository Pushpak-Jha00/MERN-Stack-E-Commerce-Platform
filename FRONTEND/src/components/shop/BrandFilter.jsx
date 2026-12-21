import { useEffect } from "react";

import useBrandStore from "../../store/brand.store";
import useProductStore from "../../store/product.store";

const BrandFilter = () => {
  const { brands, fetchBrands } = useBrandStore();
  const { filters, setFilters } = useProductStore();

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  return (
    <div className="rounded-lg border bg-white p-4">
      <h3 className="mb-4 text-lg font-semibold">Brands</h3>

      <select
        value={filters.brand}
        onChange={(e) =>
          setFilters({
            brand: e.target.value,
            page: 1,
          })
        }
        className="w-full rounded-lg border p-2 outline-none"
      >
        <option value="">All Brands</option>

        {brands.map((brand) => (
          <option key={brand._id} value={brand._id}>
            {brand.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default BrandFilter;
