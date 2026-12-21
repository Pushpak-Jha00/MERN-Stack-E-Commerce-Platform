import { useState } from "react";
import { Trash2, Pencil } from "lucide-react";

import useAuthStore from "../../store/auth.store";
import useReviewStore from "../../store/review.store";

import StarRating from "./StarRating";
import ReviewForm from "./ReviewForm";

const ReviewCard = ({ review }) => {
  const { user } = useAuthStore();

  const { removeReview } = useReviewStore();

  const [editing, setEditing] = useState(false);

  const isOwner = user?._id === review.user._id;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    await removeReview(review.product, review._id);
  };

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      {editing ? (
        <ReviewForm
          productId={review.product}
          existingReview={review}
          onSuccess={() => setEditing(false)}
        />
      ) : (
        <>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src={
                  review.user.avatar ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    `${review.user.firstName} ${review.user.lastName}`,
                  )}`
                }
                alt={review.user.firstName}
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <h3 className="font-semibold">
                  {review.user.firstName} {review.user.lastName}
                </h3>

                <p className="text-sm text-gray-500">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {isOwner && (
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(true)}
                  className="rounded-md p-2 hover:bg-gray-100"
                >
                  <Pencil size={18} />
                </button>

                <button
                  onClick={handleDelete}
                  className="rounded-md p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="mt-4">
            <StarRating rating={review.rating} readOnly />
          </div>

          <p className="mt-4 whitespace-pre-line text-gray-700">
            {review.comment}
          </p>

          {review.adminReply && (
            <div className="mt-6 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-4">
              <h4 className="font-semibold text-blue-700">Seller Reply</h4>

              <p className="mt-2 text-gray-700">{review.adminReply}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ReviewCard;
