import Product from "../models/Product.js";
import Review from "../models/Review.js";

const updateProductRating = async (productId) => {
  const reviews = await Review.find({
    product: productId,
    isActive: true,
  });

  const totalReviews = reviews.length;

  let averageRating = 0;

  if (totalReviews > 0) {
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);

    averageRating = Number((totalRating / totalReviews).toFixed(1));
  }

  await Product.findByIdAndUpdate(productId, {
    averageRating,
    totalReviews,
  });
};

export default updateProductRating;
