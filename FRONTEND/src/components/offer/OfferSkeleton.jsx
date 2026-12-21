const OfferSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Image */}

      <div className="h-64 animate-pulse bg-gray-200" />

      {/* Content */}

      <div className="space-y-4 p-6">
        <div className="h-6 w-3/4 animate-pulse rounded bg-gray-200" />

        <div className="h-4 animate-pulse rounded bg-gray-100" />

        <div className="h-4 w-5/6 animate-pulse rounded bg-gray-100" />

        <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />

        <div className="mt-6 h-11 w-36 animate-pulse rounded-xl bg-gray-200" />
      </div>
    </div>
  );
};

export default OfferSkeleton;
