import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import ProductGrid from "../../components/product/ProductGrid";
import FilterSidebar from "../../components/shop/FilterSidebar";
import Pagination from "../../components/common/Pagination";

import useProductStore from "../../store/product.store";

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const { products, loading, filters, fetchProducts, setFilters } =
    useProductStore();

  // ======================================
  // Read URL -> Store
  // ======================================

  useEffect(() => {
    setFilters({
      search: searchParams.get("search") || "",
      category: searchParams.get("category") || "",
      brand: searchParams.get("brand") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      sort: searchParams.get("sort") || "newest",
      page: Number(searchParams.get("page")) || 1,
      limit: 12,
    });
  }, [searchParams, setFilters]);

  // ======================================
  // Fetch Products
  // ======================================

  useEffect(() => {
    fetchProducts(filters);
  }, [filters, fetchProducts]);

  // ======================================
  // Store -> URL
  // ======================================

  useEffect(() => {
    const params = {};

    if (filters.search) params.search = filters.search;
    if (filters.category) params.category = filters.category;
    if (filters.brand) params.brand = filters.brand;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;

    if (filters.sort && filters.sort !== "newest") {
      params.sort = filters.sort;
    }

    if (filters.page > 1) {
      params.page = filters.page;
    }

    setSearchParams(params, {
      replace: true,
    });
  }, [filters, setSearchParams]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}

        <aside>
          <FilterSidebar />
        </aside>

        {/* Products */}

        <main className="space-y-8">
          <ProductGrid products={products} loading={loading} />

          {!loading && products.length > 0 && <Pagination />}
        </main>
      </div>
    </section>
  );
};

export default ShopPage;
