import Review from "../models/Review.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

import asyncHandler from "../utils/asyncHadler.js";
import updateProductRating from "../utils/updateProductRating.js";

export const createReview = asyncHandler(async (req, res) => {
  const { product, rating, comment } = req.body;

  const productExists = await Product.findById(product);

  if (!productExists) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  // Check Delivered Order

  const deliveredOrder = await Order.findOne({
    user: req.user._id,
    "orderItems.product": product,
    orderStatus: "DELIVERED",
  });

  if (!deliveredOrder) {
    return res.status(400).json({
      success: false,
      message: "You can review only delivered products",
    });
  }

  const alreadyReviewed = await Review.findOne({
    user: req.user._id,
    product,
  });

  if (alreadyReviewed) {
    return res.status(400).json({
      success: false,
      message: "You already reviewed this product",
    });
  }

  const review = await Review.create({
    user: req.user._id,
    product,
    rating,
    comment,
  });

  await updateProductRating(product);

  const populatedReview = await Review.findById(review._id).populate(
    "user",
    "firstName lastName avatar",
  );

  return res.status(201).json({
    success: true,
    message: "Review added successfully",
    review: populatedReview,
  });
});

export const getProductReviews = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  const reviews = await Review.find({
    product: productId,
    isActive: true,
  })
    .populate("user", "firstName lastName avatar")
    .sort({
      createdAt: -1,
    });

  return res.status(200).json({
    success: true,
    totalReviews: reviews.length,
    averageRating: product.averageRating,
    reviews,
  });
});

export const updateReview = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { rating, comment } = req.body;

  const review = await Review.findById(id);

  if (!review || !review.isActive) {
    return res.status(404).json({
      success: false,
      message: "Review not found.",
    });
  }

  // User can update only their own review
  if (review.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: "You are not authorized to update this review.",
    });
  }

  review.rating = rating;
  review.comment = comment;

  await review.save();

  console.log("Review Product:", review.product);

  await updateProductRating(review.product);

  const updatedReview = await Review.findById(review._id).populate(
    "user",
    "firstName lastName avatar",
  );

  return res.status(200).json({
    success: true,
    message: "Review updated successfully.",
    review: updatedReview,
  });
});

export const deleteReview = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const review = await Review.findById(id);

  if (!review || !review.isActive) {
    return res.status(404).json({
      success: false,
      message: "Review not found.",
    });
  }

  // User can delete only their own review
  if (review.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: "You are not authorized to delete this review.",
    });
  }

  review.isActive = false;

  await review.save();

  await updateProductRating(review.product);

  return res.status(200).json({
    success: true,
    message: "Review deleted successfully.",
  });
});
