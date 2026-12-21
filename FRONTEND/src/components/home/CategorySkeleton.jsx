const CategorySkeleton = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Image */}

      <div className="relative h-80 animate-pulse overflow-hidden bg-gray-200">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>

      {/* Content */}

      <div className="space-y-4 p-6">
        <div className="h-3 w-24 rounded-full bg-gray-200" />

        <div className="h-8 w-40 rounded-lg bg-gray-200" />

        <div className="h-4 w-32 rounded-full bg-gray-200" />
      </div>
    </div>
  );
};

export default CategorySkeleton;
