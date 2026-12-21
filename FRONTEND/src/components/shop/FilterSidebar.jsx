import CategoryFilter from "./CategoryFilter.jsx";
import BrandFilter from "./BrandFilter.jsx";
import PriceFilter from "./PriceFilter.jsx";
import SortFilter from "./SortFilter.jsx";
import ClearFilters from "./ClearFilters.jsx";

const FilterSidebar = () => {
  return (
    <div className="space-y-6">
      <CategoryFilter />
      <BrandFilter />
      <PriceFilter />
      <SortFilter />
      <ClearFilters />
    </div>
  );
};

export default FilterSidebar;