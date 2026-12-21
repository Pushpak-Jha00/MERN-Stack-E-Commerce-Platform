import useProductStore from "../../store/product.store";

const ClearFilters = () => {
  const { resetFilters } = useProductStore();

  return (
    <button
      onClick={resetFilters}
      className="w-full rounded-lg bg-black py-3 text-white transition hover:bg-gray-800"
    >
      Clear Filters
    </button>
  );
};

export default ClearFilters;