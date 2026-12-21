import Brand from "../models/Brand.js";
import asyncHandler from "../utils/asyncHadler.js";
import { uploadImage, deleteImage } from "../utils/cloudinary.js";

export const createBrand = asyncHandler(async (req, res) => {
  const { name } = req.body;

  const exists = await Brand.findOne({ name });

  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Brand already exists",
    });
  }

  let logo = {
    public_id: "",
    url: "",
  };

  if (req.file) {
    const result = await uploadImage(
      req.file,
      "fashion-store/brands"
    );

    logo = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  const brand = await Brand.create({
    name,
    logo,
  });

  res.status(201).json({
    success: true,
    message: "Brand created successfully",
    brand,
  });
});

export const getBrands = asyncHandler(async (req, res) => {
  const brands = await Brand.find({
    isActive: true,
  }).sort({
    name: 1,
  });

  res.status(200).json({
    success: true,
    brands,
  });
});

export const getAllBrandsAdmin = asyncHandler(async (req, res) => {
  const brands = await Brand.find().sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    brands,
  });
});

export const updateBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    return res.status(404).json({
      success: false,
      message: "Brand not found",
    });
  }

  if (req.body.name) {
    brand.name = req.body.name;
  }

  if (req.file) {
    if (brand.logo.public_id) {
      await deleteImage(brand.logo.public_id);
    }

    const result = await uploadImage(
      req.file,
      "fashion-store/brands"
    );

    brand.logo = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  await brand.save();

  res.status(200).json({
    success: true,
    message: "Brand updated successfully",
    brand,
  });
});

export const deleteBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    return res.status(404).json({
      success: false,
      message: "Brand not found",
    });
  }

  brand.isActive = false;

  await brand.save();

  res.status(200).json({
    success: true,
    message: "Brand deleted successfully",
  });
});

export const restoreBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    return res.status(404).json({
      success: false,
      message: "Brand not found",
    });
  }

  brand.isActive = true;

  await brand.save();

  res.status(200).json({
    success: true,
    message: "Brand restored successfully",
    brand,
  });
});

export const getAdminBrandById = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    return res.status(404).json({
      success: false,
      message: "Brand not found",
    });
  }

  res.status(200).json({
    success: true,
    brand,
  });
});