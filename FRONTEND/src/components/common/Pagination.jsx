import { ChevronLeft, ChevronRight } from "lucide-react";
import useProductStore from "../../store/product.store";

const Pagination = () => {
  const { pagination, filters, setFilters } = useProductStore();

  const { page, totalPages } = pagination;

  if (totalPages <= 1) return null;

  const changePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;

    setFilters({
      ...filters,
      page: newPage,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const getPages = () => {
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (page > 3) {
      pages.push("...");
    }

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
      {/* Previous */}

      <button
        onClick={() => changePage(page - 1)}
        disabled={page === 1}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 font-medium shadow-sm transition-all hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={18} />
        Previous
      </button>

      {/* Page Numbers */}

      <div className="flex items-center gap-2">
        {getPages().map((item, index) =>
          item === "..." ? (
            <span key={index} className="px-2 text-lg font-bold text-gray-500">
              ...
            </span>
          ) : (
            <button
              key={item}
              onClick={() => changePage(item)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border font-semibold transition-all ${
                page === item
                  ? "border-black bg-black text-white shadow-lg"
                  : "border-gray-300 bg-white hover:-translate-y-0.5 hover:border-black hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ),
        )}
      </div>

      {/* Next */}

      <button
        onClick={() => changePage(page + 1)}
        disabled={page === totalPages}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 font-medium shadow-sm transition-all hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;
