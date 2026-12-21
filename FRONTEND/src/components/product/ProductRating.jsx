import { Star } from "lucide-react";

const ProductRating = ({ rating = 0, totalReviews = 0 }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-full bg-yellow-100 px-2 py-1">
        <Star size={14} className="fill-yellow-500 text-yellow-500" />

        <span className="text-xs font-semibold text-yellow-800">
          {Number(rating).toFixed(1)}
        </span>
      </div>

      <span className="text-xs text-gray-500">({totalReviews})</span>
    </div>
  );
};

export default ProductRating;
