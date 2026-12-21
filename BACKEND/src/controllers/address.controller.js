import Address from "../models/Address.js";
import asyncHandler from "../utils/asyncHadler.js";

export const addAddress = asyncHandler(async (req, res) => {
  const {
    fullName,
    phone,
    alternatePhone,
    addressLine1,
    addressLine2,
    landmark,
    city,
    state,
    country,
    postalCode,
    addressType,
    isDefault,
    deliveryInstructions,
  } = req.body;

  // Remove previous default address
  if (isDefault) {
    await Address.updateMany(
      {
        user: req.user._id,
      },
      {
        isDefault: false,
      },
    );
  }

  // First address becomes default automatically
  const addressCount = await Address.countDocuments({
    user: req.user._id,
  });

  const address = await Address.create({
    user: req.user._id,
    fullName,
    phone,
    alternatePhone,
    addressLine1,
    addressLine2,
    landmark,
    city,
    state,
    country,
    postalCode,
    addressType,
    deliveryInstructions,
    isDefault: addressCount === 0 ? true : isDefault,
  });

  res.status(201).json({
    success: true,
    message: "Address added successfully",
    address,
  });
});


export const getMyAddresses = asyncHandler(async (req, res) => {
  const addresses = await Address.find({
    user: req.user._id,
  }).sort({
    isDefault: -1,
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    addresses,
  });
});


export const updateAddress = asyncHandler(async (req, res) => {
  const address = await Address.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!address) {
    return res.status(404).json({
      success: false,
      message: "Address not found",
    });
  }

  Object.assign(address, req.body);

  if (req.body.isDefault) {
    await Address.updateMany(
      {
        user: req.user._id,
        _id: { $ne: address._id },
      },
      {
        isDefault: false,
      }
    );
  }

  await address.save();

  res.status(200).json({
    success: true,
    message: "Address updated successfully",
    address,
  });
});


export const deleteAddress = asyncHandler(async (req, res) => {
  const address = await Address.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!address) {
    return res.status(404).json({
      success: false,
      message: "Address not found",
    });
  }

  const wasDefault = address.isDefault;

  await address.deleteOne();

  // If deleted address was default,
  // make another address default
  if (wasDefault) {
    const firstAddress = await Address.findOne({
      user: req.user._id,
    });

    if (firstAddress) {
      firstAddress.isDefault = true;
      await firstAddress.save();
    }
  }

  res.status(200).json({
    success: true,
    message: "Address deleted successfully",
  });
});


export const setDefaultAddress = asyncHandler(async (req, res) => {
  const address = await Address.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!address) {
    return res.status(404).json({
      success: false,
      message: "Address not found",
    });
  }

  await Address.updateMany(
    {
      user: req.user._id,
    },
    {
      isDefault: false,
    }
  );

  address.isDefault = true;

  await address.save();

  res.status(200).json({
    success: true,
    message: "Default address updated",
    address,
  });
});