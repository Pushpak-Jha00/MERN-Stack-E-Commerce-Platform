import { Search, X } from "lucide-react";

import useProductStore from "../../store/product.store";

const SearchBar = () => {
  const { filters, setFilters } = useProductStore();

  const handleSearchChange = (e) => {
    setFilters({
      search: e.target.value,
      page: 1,
    });
  };

  const clearSearch = () => {
    setFilters({
      search: "",
      page: 1,
    });
  };

  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="search"
        placeholder="Search for products..."
        value={filters.search}
        onChange={handleSearchChange}
        className="h-11 w-full rounded-full border border-gray-300 bg-white py-2 pl-11 pr-11 text-sm transition-all duration-300 placeholder:text-gray-400 focus:border-black focus:ring-4 focus:ring-black/10 focus:outline-none"
      />

      {filters.search && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-gray-100"
        >
          <X size={16} className="text-gray-500" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
