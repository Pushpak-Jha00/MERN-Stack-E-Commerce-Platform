import { useEffect, useState } from "react";

import StarRating from "./StarRating";
import useReviewStore from "../../store/review.store";

const ReviewForm = ({ productId, existingReview = null, onSuccess }) => {
  const { addReview, editReview } = useReviewStore();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (existingReview) {
      setRating(existingReview.rating);
      setComment(existingReview.comment);
    }
  }, [existingReview]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rating) {
      return;
    }

    try {
      setSubmitting(true);

      if (existingReview) {
        const currentProductId = productId || existingReview.product;

        await editReview(currentProductId, existingReview._id, {
          rating,
          comment,
        });
      } else {
        const currentProductId = productId || existingReview?.product;

        await addReview(currentProductId, {
          product: currentProductId,
          rating,
          comment,
        });
      }

      if (!existingReview) {
        setRating(0);
        setComment("");
      }

      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border p-6">
      <h2 className="text-xl font-semibold">
        {existingReview ? "Edit Review" : "Write a Review"}
      </h2>

      <div>
        <label className="mb-2 block font-medium">Rating</label>

        <StarRating rating={rating} onChange={setRating} />
      </div>

      <div>
        <label className="mb-2 block font-medium">Comment</label>

        <textarea
          rows={5}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          className="w-full rounded-lg border p-3 outline-none focus:ring-2 focus:ring-black"
          required
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-black px-6 py-3 text-white transition hover:bg-gray-800 disabled:opacity-50"
      >
        {submitting
          ? "Submitting..."
          : existingReview
            ? "Update Review"
            : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;
