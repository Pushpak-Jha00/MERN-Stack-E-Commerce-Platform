import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Brand from "../models/Brand.js";

import asyncHandler from "../utils/asyncHadler.js";

import { deleteImage, uploadMultipleImages } from "../utils/cloudinary.js";

export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    category,
    brand,
    mrp,
    price,
    hasSizes,
    sizes,
    stock,
    colors,
    replacement,
    featuredOrder,
    tags,
  } = req.body;

  const hasSizesValue = hasSizes === "true";

  const parsedSizes =
    typeof sizes === "string" ? JSON.parse(sizes) : sizes || [];

  const parsedColors =
    typeof colors === "string" ? JSON.parse(colors) : colors || [];

  const parsedTags = typeof tags === "string" ? JSON.parse(tags) : tags || [];
  // Check Category

  const categoryExists = await Category.findById(category);

  if (!categoryExists) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
    });
  }

  // Check Brand

  const brandExists = await Brand.findById(brand);

  if (!brandExists) {
    return res.status(404).json({
      success: false,
      message: "Brand not found",
    });
  }

  // Upload Images

  let productImages = [];

  if (req.files && req.files.length > 0) {
    productImages = await uploadMultipleImages(
      req.files,
      "fashion-store/products",
    );
  }

  // Total Stock

  // let totalStock = stock;

  // if (hasSizes) {
  //   totalStock = sizes.reduce((total, item) => {
  //     return total + Number(item.stock || 0);
  //   }, 0);
  // }

  let totalStock = Number(stock || 0);

  if (hasSizesValue) {
    totalStock = parsedSizes.reduce((total, item) => {
      return total + Number(item.stock || 0);
    }, 0);
  }

  // Create Product

  const product = await Product.create({
    name,

    description,

    category,

    brand,

    mrp,

    price,

    images: productImages,

    hasSizes: hasSizesValue,

    sizes: parsedSizes,

    stock: totalStock,

    colors: parsedColors,

    replacement,

    featuredOrder,

    tags: parsedTags,
  });

  res.status(201).json({
    success: true,

    message: "Product created successfully",

    product,
  });
});

// Update Product
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  const {
    name,
    description,
    category,
    brand,
    mrp,
    price,
    hasSizes,
    sizes,
    stock,
    colors,
    replacement,
    featuredOrder,
    tags,
  } = req.body;

  // Check Category
  if (category) {
    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    product.category = category;
  }

  // Check Brand
  if (brand) {
    const brandExists = await Brand.findById(brand);

    if (!brandExists) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    product.brand = brand;
  }

  // Basic Fields
  if (name) product.name = name;
  if (description) product.description = description;
  if (mrp) product.mrp = mrp;
  if (price) product.price = price;

  // Sizes & Stock
  if (hasSizes !== undefined) {
    product.hasSizes = hasSizes;
  }

  if (product.hasSizes) {
    if (sizes) {
      product.sizes = sizes;

      product.stock = sizes.reduce((total, item) => {
        return total + Number(item.stock || 0);
      }, 0);
    }
  } else {
    product.stock = Number(stock || 0);
    product.sizes = [];
  }

  // Colors
  if (colors) {
    product.colors = colors;
  }

  // Tags
  if (tags) {
    product.tags = tags;
  }

  // Replacement
  if (replacement) {
    product.replacement = replacement;
  }

  // Featured Order
  if (featuredOrder !== undefined) {
    product.featuredOrder = featuredOrder;
  }

  // Images
  if (req.files && req.files.length > 0) {
    // Delete Old Images
    for (const image of product.images) {
      await deleteImage(image.public_id);
    }

    // Upload New Images
    const images = await uploadMultipleImages(
      req.files,
      "fashion-store/products",
    );

    product.images = images;
  }

  await product.save();

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    product,
  });
});

// Get All Products
export const getProducts = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    brand,
    tag,
    minPrice,
    maxPrice,
    sort,
    page = 1,
    limit = 12,
  } = req.query;

  const query = {
    isActive: true,
  };

  // Search
  if (search) {
    query.name = {
      $regex: search,
      $options: "i",
    };
  }

  // Category
  if (category) {
    query.category = category;
  }

  // Brand
  if (brand) {
    query.brand = brand;
  }

  // Tag
  if (tag) {
    query.tags = tag;
  }

  // Price
  if (minPrice || maxPrice) {
    query.price = {};

    if (minPrice) {
      query.price.$gte = Number(minPrice);
    }

    if (maxPrice) {
      query.price.$lte = Number(maxPrice);
    }
  }

  const skip = (page - 1) * limit;

  const products = await Product.find(query)
    .populate("category", "name slug")
    .populate("brand", "name slug")
    .sort(sort || "-createdAt")
    .skip(skip)
    .limit(Number(limit));

  const totalProducts = await Product.countDocuments(query);

  res.status(200).json({
    success: true,

    products,

    pagination: {
      page: Number(page),
      limit: Number(limit),
      totalProducts,
      totalPages: Math.ceil(totalProducts / limit),
    },
  });
});

// Get Single Product
export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({
    slug: req.params.slug,
    isActive: true,
  })
    .populate("category")
    .populate("brand");

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    product,
  });
});

// Soft Delete Product
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  product.isActive = false;

  await product.save();

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});

// Restore Product
export const restoreProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  product.isActive = true;

  await product.save();

  res.status(200).json({
    success: true,
    message: "Product restored successfully",
    product,
  });
});

// Admin Product List
export const getAllProductsAdmin = asyncHandler(async (req, res) => {
  const products = await Product.find()
    .populate("category", "name")
    .populate("brand", "name")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: products.length,
    products,
  });
});

export const getAdminProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate("category")
    .populate("brand");

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    product,
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product || !product.isActive) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  return res.status(200).json({
    success: true,
    product,
  });
});


// ======================================
// Get Featured Products
// ======================================

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 8;

  const products = await Product.find({
    isActive: true,
    tags: "FEATURED",
  })
    .populate("category", "name slug")
    .populate("brand", "name slug")
    .sort({
      featuredOrder: 1,
      createdAt: -1,
    })
    .limit(limit);

  return res.status(200).json({
    success: true,
    products,
  });
});


// ======================================
// Get Best Seller Products
// ======================================

export const getBestSellerProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 8;

  const products = await Product.find({
    isActive: true,
  })
    .populate("category", "name slug")
    .populate("brand", "name slug")
    .sort({
      soldCount: -1,
      createdAt: -1,
    })
    .limit(limit);

  return res.status(200).json({
    success: true,
    products,
  });
});


// ======================================
// Get Top Rated Products
// ======================================

export const getTopRatedProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 8;

  const products = await Product.find({
    isActive: true,
  })
    .populate("category", "name slug")
    .populate("brand", "name slug")
    .sort({
      averageRating: -1,
      totalReviews: -1,
      createdAt: -1,
    })
    .limit(limit);

  return res.status(200).json({
    success: true,
    products,
  });
});
