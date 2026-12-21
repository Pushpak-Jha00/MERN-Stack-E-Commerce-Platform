const ProductSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Image */}

      <div className="relative animate-pulse">
        <div className="h-72 w-full bg-gray-200" />

        {/* Discount Badge */}

        <div className="absolute left-3 top-3 h-6 w-16 rounded-full bg-gray-300" />

        {/* Wishlist */}

        <div className="absolute right-3 top-3 h-10 w-10 rounded-full bg-gray-300" />
      </div>

      {/* Content */}

      <div className="space-y-4 p-5 animate-pulse">
        {/* Brand */}

        <div className="h-3 w-24 rounded bg-gray-200" />

        {/* Product Name */}

        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-2/3 rounded bg-gray-200" />
        </div>

        {/* Rating */}

        <div className="flex items-center gap-3">
          <div className="h-6 w-14 rounded-full bg-gray-200" />
          <div className="h-3 w-20 rounded bg-gray-200" />
        </div>

        {/* Price */}

        <div className="flex items-center gap-3">
          <div className="h-8 w-24 rounded bg-gray-200" />
          <div className="h-5 w-16 rounded bg-gray-200" />
        </div>

        {/* Stock */}

        <div className="h-4 w-20 rounded bg-gray-200" />

        {/* Button */}

        <div className="mt-2 h-11 rounded-xl bg-gray-200" />
      </div>
    </div>
  );
};

export default ProductSkeleton;