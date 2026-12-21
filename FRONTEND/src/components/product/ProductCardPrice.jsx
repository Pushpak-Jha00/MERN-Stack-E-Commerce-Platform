const ProductCardPrice = ({ mrp = 0, price = 0, discount = 0 }) => {
  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-2xl font-bold text-gray-900">
          ₹{price.toLocaleString()}
        </span>

        {mrp > price && (
          <span className="text-sm text-gray-400 line-through">
            ₹{mrp.toLocaleString()}
          </span>
        )}

        {discount > 0 && (
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
            {discount}% OFF
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductCardPrice;
