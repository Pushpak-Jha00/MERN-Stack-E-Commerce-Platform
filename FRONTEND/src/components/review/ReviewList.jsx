import { useEffect } from "react";

import useReviewStore from "../../store/review.store";

import StarRating from "./StarRating";
import ReviewCard from "./ReviewCard";

const ReviewList = ({ productId }) => {
  const {
    reviews,
    averageRating,
    totalReviews,
    loading,
    fetchReviews,
  } = useReviewStore();

  useEffect(() => {
    if (productId) {
      fetchReviews(productId);
    }
  }, [productId, fetchReviews]);

  if (loading) {
    return (
      <div className="rounded-xl border p-6 text-center">
        Loading reviews...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              Customer Reviews
            </h2>

            <p className="text-gray-500">
              {totalReviews} Review{totalReviews !== 1 && "s"}
            </p>
          </div>

          <div className="text-center md:text-right">
            <div className="text-4xl font-bold">
              {averageRating.toFixed(1)}
            </div>

            <StarRating
              rating={Math.round(averageRating)}
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Empty State */}
      {reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-gray-500">
          No reviews yet.
          <br />
          Be the first to review this product.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewList;