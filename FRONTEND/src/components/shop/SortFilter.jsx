import useProductStore from "../../store/product.store";

const SortFilter = () => {
  const { filters, setFilters } = useProductStore();

  return (
    <div className="rounded-lg border bg-white p-4">
      <h3 className="mb-4 text-lg font-semibold">
        Sort By
      </h3>

      <select
        value={filters.sort}
        onChange={(e) =>
          setFilters({
            sort: e.target.value,
            page: 1,
          })
        }
        className="w-full rounded-lg border p-2"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDesc">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
        <option value="bestSelling">Best Selling</option>
      </select>
    </div>
  );
};

export default SortFilter;