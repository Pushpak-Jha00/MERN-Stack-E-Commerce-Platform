import useProductStore from "../../store/product.store";

const PriceFilter = () => {
  const { filters, setFilters } = useProductStore();

  return (
    <div className="rounded-lg border bg-white p-4">
      <h3 className="mb-4 text-lg font-semibold">
        Price
      </h3>

      <div className="space-y-3">
        <input
          type="number"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={(e) =>
            setFilters({
              minPrice: e.target.value,
              page: 1,
            })
          }
          className="w-full rounded-lg border p-2"
        />

        <input
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters({
              maxPrice: e.target.value,
              page: 1,
            })
          }
          className="w-full rounded-lg border p-2"
        />
      </div>
    </div>
  );
};

export default PriceFilter;