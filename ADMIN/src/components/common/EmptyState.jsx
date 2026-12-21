const EmptyState = ({ title }) => {
  return (
    <div className="rounded-xl border border-dashed p-12 text-center">
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <p className="mt-2 text-gray-500">
        No data available.
      </p>
    </div>
  );
};

export default EmptyState;