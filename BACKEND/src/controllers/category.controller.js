import Category from "../models/Category.js";
import asyncHandler from "../utils/asyncHadler.js";

import { uploadImage, deleteImage } from "../utils/cloudinary.js";

export const createCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;

  const exists = await Category.findOne({
    name,
  });

  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Category already exists",
    });
  }

  let image = {
    public_id: "",
    url: "",
  };

  if (req.file) {
    const result = await uploadImage(req.file, "fashion-store/categories");

    image = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  const category = await Category.create({
    name,
    image,
  });

  res.status(201).json({
    success: true,
    message: "Category created successfully",
    category,
  });
});

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({
    isActive: true,
  }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    count: categories.length,
    categories,
  });
});

export const getCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({
    slug: req.params.slug,
  });

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
    });
  }

  res.status(200).json({
    success: true,
    category,
  });
});

export const getAllCategoriesAdmin = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    categories,
  });
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
    });
  }

  if (req.body.name) {
    category.name = req.body.name;
  }

  if (req.file) {
    if (category.image.public_id) {
      await deleteImage(category.image.public_id);
    }

    const result = await uploadImage(req.file, "fashion-store/categories");

    category.image = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  await category.save();

  res.status(200).json({
    success: true,
    message: "Category updated successfully",
    category,
  });
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
    });
  }

  category.isActive = false;

  await category.save();

  res.status(200).json({
    success: true,
    message: "Category deleted successfully",
  });
});

export const restoreCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
    });
  }

  category.isActive = true;

  await category.save();

  res.status(200).json({
    success: true,
    message: "Category restored successfully",
    category,
  });
});

export const getAdminCategoryById = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
    });
  }

  res.status(200).json({
    success: true,
    category,
  });
});

export const getAdminCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    categories,
  });
});
