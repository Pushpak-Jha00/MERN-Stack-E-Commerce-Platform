import Cart from "../models/Cart.js";
import Address from "../models/Address.js";
import Coupon from "../models/Coupon.js";
import Wallet from "../models/Wallet.js";

import asyncHandler from "../utils/asyncHadler.js";

// import {
//   DELIVERY_CHARGE,
//   FREE_DELIVERY_AMOUNT,
//   GST_PERCENTAGE,
// } from "../constants/order.constants.js";

import { getStoreSettings } from "../utils/settings.js";

export const checkoutSummary = asyncHandler(async (req, res) => {
  console.log("checkoutSummary controller called");
  const { addressId, couponCode, paymentMethod, useWallet = false } = req.body;

  // ===============================
  // GET USER CART
  // ===============================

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

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Your cart is empty",
    });
  }

  // ===============================
  // GET ADDRESS
  // ===============================

  const address = await Address.findOne({
    _id: addressId,
    user: req.user._id,
  });

  if (!address) {
    return res.status(404).json({
      success: false,
      message: "Address not found",
    });
  }

  // ===============================
  // CALCULATE SUBTOTAL
  // ===============================

  let subTotal = 0;

  const items = [];

  for (const item of cart.items) {
    const product = item.product;

    if (!product || !product.isActive) {
      return res.status(400).json({
        success: false,
        message: `${product?.name || "Product"} is unavailable`,
      });
    }

    // Check Stock
    if (product.hasSizes) {
      const selectedSize = product.sizes.find(
        (size) => size.size === item.size,
      );

      if (!selectedSize) {
        return res.status(400).json({
          success: false,
          message: `${product.name} size not available`,
        });
      }

      if (selectedSize.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is out of stock`,
        });
      }
    } else {
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is out of stock`,
        });
      }
    }

    subTotal += product.price * item.quantity;

    items.push({
      product: product._id,
      name: product.name,
      image: product.images[0]?.url || "",
      price: product.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      total: product.price * item.quantity,
    });
  }

  // ===============================
  // COUPON
  // ===============================

  let couponDiscount = 0;

  let appliedCoupon = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({
      code: couponCode.toUpperCase(),
      isActive: true,
    });

    if (!coupon) {
      return res.status(400).json({
        success: false,
        message: "Invalid coupon",
      });
    }

    const today = new Date();

    if (today < coupon.startDate) {
      return res.status(400).json({
        success: false,
        message: "Coupon is not active yet",
      });
    }

    if (today > coupon.expiryDate) {
      return res.status(400).json({
        success: false,
        message: "Coupon has expired",
      });
    }

    if (subTotal < coupon.minimumOrderAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount is ₹${coupon.minimumOrderAmount}`,
      });
    }

    if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
      return res.status(400).json({
        success: false,
        message: "Coupon usage limit reached",
      });
    }

    if (coupon.discountType === "PERCENTAGE") {
      couponDiscount = (subTotal * coupon.discountValue) / 100;

      if (
        coupon.maximumDiscount > 0 &&
        couponDiscount > coupon.maximumDiscount
      ) {
        couponDiscount = coupon.maximumDiscount;
      }
    } else {
      couponDiscount = coupon.discountValue;
    }

    appliedCoupon = {
      code: coupon.code,
      discount: couponDiscount,
    };
  }

  // ===============================
  // STORE SETTINGS
  // ===============================

  const settings = await getStoreSettings();

  const DELIVERY_CHARGE = settings.order.deliveryCharge;

  const FREE_DELIVERY_AMOUNT = settings.order.freeDeliveryAmount;

  const GST_PERCENTAGE = settings.order.gstPercentage;

  // ===============================
  // DELIVERY CHARGE
  // ===============================

  const deliveryCharge = subTotal >= FREE_DELIVERY_AMOUNT ? 0 : DELIVERY_CHARGE;

  // ===============================
  // GST
  // ===============================

  const taxableAmount = subTotal - couponDiscount + deliveryCharge;

  const gst = Number(((taxableAmount * GST_PERCENTAGE) / 100).toFixed(2));

  // ===============================
  // GRAND TOTAL
  // ===============================

  const grandTotal = Number((taxableAmount + gst).toFixed(2));

  // ===============================
  // WALLET
  // ===============================

  let walletBalance = 0;
  let walletUsed = 0;
  let payableAmount = grandTotal;

  if (useWallet) {
    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    console.log("Wallet:", wallet);

    if (wallet && wallet.balance > 0) {
      walletBalance = wallet.balance;

      walletUsed = Math.min(wallet.balance, grandTotal);

      payableAmount = Number((grandTotal - walletUsed).toFixed(2));
    }
  }

  // ===============================
  // RESPONSE
  // ===============================

  return res.status(200).json({
    success: true,

    address,

    items,

    coupon: appliedCoupon,

    paymentMethod,

    pricing: {
      subTotal,
      couponDiscount,
      deliveryCharge,
      gst,
      grandTotal,

      walletBalance,
      walletUsed,
      payableAmount,
    },
  });
});
