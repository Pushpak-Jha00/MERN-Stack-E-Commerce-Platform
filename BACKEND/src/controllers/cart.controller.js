import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHadler.js";
import { getStoreSettings } from "../utils/settings.js";

export const addToCart = asyncHandler(async (req, res) => {
  const { product, quantity, size, color } = req.body;

  // Check Product

  const productData = await Product.findById(product);

  if (!productData || !productData.isActive) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  // Check Size

  let selectedSize = null;

  if (productData.hasSizes) {
    selectedSize = productData.sizes.find((item) => item.size === size);

    if (!selectedSize) {
      return res.status(400).json({
        success: false,
        message: "Invalid size selected",
      });
    }

    if (selectedSize.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: "Selected size is out of stock",
      });
    }
  } else {
    if (productData.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: "Product is out of stock",
      });
    }
  }

  // Find Cart

  let cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: [],
    });
  }

  // Existing Item

  const existingItem = cart.items.find(
    (item) =>
      item.product.toString() === product &&
      item.size === (size || "") &&
      item.color === (color || ""),
  );

  if (existingItem) {
    const newQuantity = existingItem.quantity + quantity;

    // Check stock
    if (selectedSize.stock < newQuantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${selectedSize.stock} items available.`,
      });
    }

    existingItem.quantity = newQuantity;
  } else {
    // Check stock for new item
    if (selectedSize.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${selectedSize.stock} items available.`,
      });
    }

    cart.items.push({
      product,
      quantity,
      size: size || "",
      color: color || "",
    });
  }

  await cart.save();

  res.status(200).json({
    success: true,
    message: "Product added to cart",
    cart,
  });
});

export const getMyCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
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

  if (!cart) {
    return res.status(200).json({
      success: true,
      cart: {
        items: [],
      },
    });
  }

  let subTotal = 0;

  cart.items.forEach((item) => {
    subTotal += item.product.price * item.quantity;
  });

  const settings = await getStoreSettings();

  const deliveryCharge =
    subTotal >= settings.order.freeDeliveryAmount
      ? 0
      : settings.order.deliveryCharge;

  const gst = Number(
    ((subTotal * settings.order.gstPercentage) / 100).toFixed(2),
  );

  const total = Number((subTotal + deliveryCharge + gst).toFixed(2));

  res.status(200).json({
    success: true,
    cart,
    summary: {
      subTotal,
      totalItems: cart.items.length,

      deliveryCharge,
      gst,
      total,

      freeDeliveryAmount: settings.order.freeDeliveryAmount,

      gstPercentage: settings.order.gstPercentage,
    },
  });
});

export const updateCartQuantity = asyncHandler(async (req, res) => {
  const { product, size, color, quantity } = req.body;

  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    return res.status(404).json({
      success: false,
      message: "Cart not found",
    });
  }

  const item = cart.items.find(
    (cartItem) =>
      cartItem.product.toString() === product &&
      cartItem.size === (size || "") &&
      cartItem.color === (color || ""),
  );

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Item not found",
    });
  }

  const productData = await Product.findById(product);

  if (!productData) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  if (productData.hasSizes) {
    const selectedSize = productData.sizes.find((s) => s.size === size);

    if (!selectedSize || quantity > selectedSize.stock) {
      return res.status(400).json({
        success: false,
        message: "Stock not available",
      });
    }
  } else {
    if (quantity > productData.stock) {
      return res.status(400).json({
        success: false,
        message: "Stock not available",
      });
    }
  }

  item.quantity = quantity;

  await cart.save();

  res.status(200).json({
    success: true,
    message: "Cart updated successfully",
    cart,
  });
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const { product, size, color } = req.body;

  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    return res.status(404).json({
      success: false,
      message: "Cart not found",
    });
  }

  cart.items = cart.items.filter(
    (item) =>
      !(
        item.product.toString() === product &&
        item.size === (size || "") &&
        item.color === (color || "")
      ),
  );

  await cart.save();

  res.status(200).json({
    success: true,
    message: "Item removed successfully",
    cart,
  });
});

export const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    return res.status(404).json({
      success: false,
      message: "Cart not found",
    });
  }

  cart.items = [];

  await cart.save();

  res.status(200).json({
    success: true,
    message: "Cart cleared successfully",
  });
});
