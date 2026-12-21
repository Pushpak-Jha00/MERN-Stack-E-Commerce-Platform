import Wishlist from "../models/Wishlist.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

import asyncHandler from "../utils/asyncHadler.js";

export const addToWishlist = asyncHandler(async (req, res) => {

  const { product } = req.body;

  const productExists = await Product.findById(product);

  if (!productExists || !productExists.isActive) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  let wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: req.user._id,
      items: [],
    });
  }

  const exists = wishlist.items.some(
    (item) =>
      item.product.toString() === product
  );

  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Product already in wishlist",
    });
  }

  wishlist.items.push({
    product,
  });

  await wishlist.save();

  res.status(200).json({
    success: true,
    message: "Product added to wishlist",
  });

});


export const getWishlist = asyncHandler(async (req, res) => {

  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  }).populate({
    path: "items.product",
    populate: [
      {
        path: "category",
        select: "name slug",
      },
      {
        path: "brand",
        select: "name slug",
      },
    ],
  });

  res.status(200).json({
    success: true,
    wishlist: wishlist || {
      items: [],
    },
  });

});


export const removeFromWishlist = asyncHandler(async (req, res) => {
  const { product } = req.params;

  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  if (!wishlist) {
    return res.status(404).json({
      success: false,
      message: "Wishlist not found",
    });
  }

  wishlist.items = wishlist.items.filter(
    (item) => item.product.toString() !== product
  );

  await wishlist.save();

  res.status(200).json({
    success: true,
    message: "Product removed from wishlist",
  });
});

export const clearWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  if (!wishlist) {
    return res.status(404).json({
      success: false,
      message: "Wishlist not found",
    });
  }

  wishlist.items = [];

  await wishlist.save();

  res.status(200).json({
    success: true,
    message: "Wishlist cleared successfully",
  });
});