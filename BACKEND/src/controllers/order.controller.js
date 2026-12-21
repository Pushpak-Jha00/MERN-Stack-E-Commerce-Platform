import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Address from "../models/Address.js";
import Coupon from "../models/Coupon.js";
import Order from "../models/Order.js";
import Wallet from "../models/Wallet.js";
import CouponUsage from "../models/CouponUsage.js";
import { creditWallet, debitWallet } from "../utils/wallet.js";
import generateOrderNumber from "../utils/generateOrderNumber.js";

import { getIO } from "../socket/socket.js";

import asyncHandler from "../utils/asyncHadler.js";

import { getStoreSettings } from "../utils/settings.js";

import ORDER_STATUS, { statusFlow } from "../constants/orderStatus.js";
import { createNotification } from "../utils/notification.js";

export const createOrder = asyncHandler(async (req, res) => {
  const { addressId, paymentMethod, couponCode, useWallet = false } = req.body;

  const settings = await getStoreSettings();

  if (paymentMethod === "COD" && !settings.payment.codEnabled) {
    return res.status(400).json({
      success: false,
      message: "Cash on Delivery is currently unavailable.",
    });
  }

  if (paymentMethod !== "COD") {
    return res.status(400).json({
      success: false,
      message: "Online payment will be available soon.",
    });
  }

  const cart = await Cart.findOne({
    user: req.user._id,
  }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Cart is empty",
    });
  }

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

  let subTotal = 0;

  let couponDiscount = 0;

  let appliedCoupon = null;

  const orderItems = [];

  for (const item of cart.items) {
    const product = item.product;

    if (!product || !product.isActive) {
      return res.status(400).json({
        success: false,
        message: `${product?.name || "Product"} is unavailable`,
      });
    }

    // Product with Sizes
    if (product.hasSizes) {
      const selectedSize = product.sizes.find(
        (size) => size.size === item.size,
      );

      if (!selectedSize) {
        return res.status(400).json({
          success: false,
          message: `${product.name} size not found`,
        });
      }

      if (selectedSize.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} (${item.size}) is out of stock`,
        });
      }
    }

    // Product without Sizes
    else {
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is out of stock`,
        });
      }
    }

    const total = product.price * item.quantity;

    subTotal += total;

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images[0]?.url || "",
      price: product.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
    });
  }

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

    const usedCount = await CouponUsage.countDocuments({
      coupon: coupon._id,
      user: req.user._id,
    });

    if (usedCount >= coupon.perUserLimit) {
      return res.status(400).json({
        success: false,
        message: "You have already used this coupon.",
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

    appliedCoupon = coupon;
  }

  // ===============================
  // STORE SETTINGS
  // ===============================

  // const settings = await getStoreSettings();

  const DELIVERY_CHARGE = settings.order.deliveryCharge;

  const FREE_DELIVERY_AMOUNT = settings.order.freeDeliveryAmount;

  const GST_PERCENTAGE = settings.order.gstPercentage;

  const deliveryCharge = subTotal >= FREE_DELIVERY_AMOUNT ? 0 : DELIVERY_CHARGE;

  const taxableAmount = subTotal - couponDiscount + deliveryCharge;

  const gst = Number(((taxableAmount * GST_PERCENTAGE) / 100).toFixed(2));

  const totalPrice = Number((taxableAmount + gst).toFixed(2));

  // ===============================
  // WALLET
  // ===============================

  let walletUsed = 0;
  let payableAmount = totalPrice;

  if (useWallet && !settings.payment.walletEnabled) {
    return res.status(400).json({
      success: false,
      message: "Wallet payment is currently unavailable.",
    });
  }

  if (useWallet) {
    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    if (wallet && wallet.balance > 0) {
      walletUsed = Math.min(wallet.balance, totalPrice);

      payableAmount = Number((totalPrice - walletUsed).toFixed(2));
    }
  }

  const order = await Order.create({
    user: req.user._id,

    orderNumber: generateOrderNumber(),

    orderItems,

    shippingAddress: {
      fullName: address.fullName,
      phone: address.phone,
      alternatePhone: address.alternatePhone,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2,
      landmark: address.landmark,
      city: address.city,
      state: address.state,
      country: address.country,
      postalCode: address.postalCode,
    },

    paymentMethod,

    paymentStatus: payableAmount === 0 ? "PAID" : "PENDING",

    orderStatus: "PLACED",

    statusHistory: [
      {
        status: "PLACED",
        updatedBy: "USER",
      },
    ],

    coupon: appliedCoupon ? appliedCoupon.code : "",

    couponDiscount,

    subTotal,

    deliveryCharge,

    gst,

    totalPrice,
    walletUsed,
    cardPaid: 0,
    payableAmount,
  });

  if (walletUsed > 0) {
    await debitWallet({
      userId: req.user._id,
      amount: walletUsed,
      description: `Payment for Order ${order._id}`,
      orderId: order._id,
    });
  }

  if (appliedCoupon) {
    await CouponUsage.create({
      coupon: appliedCoupon._id,
      user: req.user._id,
      order: order._id,
    });

    appliedCoupon.usedCount += 1;

    await appliedCoupon.save();
  }

  for (const item of orderItems) {
    const product = await Product.findById(item.product);

    if (!product) continue;

    if (product.hasSizes) {
      const selectedSize = product.sizes.find(
        (size) => size.size === item.size,
      );

      if (selectedSize) {
        selectedSize.stock -= item.quantity;
      }

      product.stock -= item.quantity;
    } else {
      product.stock -= item.quantity;
    }

    product.soldCount += item.quantity;

    await product.save();
  }

  cart.items = [];

  await cart.save();

  const orderRef = order.orderNumber || order._id;

  await createNotification({
    recipient: order.user,
    title: "Order Placed",
    message: `Your order ${orderRef} has been placed successfully.`,
    type: "ORDER",
    relatedOrder: order._id,
  });

  return res.status(201).json({
    success: true,
    message: "Order placed successfully.",
    order,
  });
});

// Get My Orders
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    user: req.user._id,
  })
    .sort({ createdAt: -1 })
    .select(
      "orderItems totalPrice paymentMethod paymentStatus orderStatus createdAt",
    );

  return res.status(200).json({
    success: true,
    totalOrders: orders.length,
    orders,
  });
});

// Get Single Order
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  return res.status(200).json({
    success: true,
    order,
  });
});

// Cancel Order
export const cancelOrder = asyncHandler(async (req, res) => {
  const { reason } = req.body;

  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  if (!["PLACED", "CONFIRMED"].includes(order.orderStatus)) {
    return res.status(400).json({
      success: false,
      message: "This order cannot be cancelled.",
    });
  }

  order.orderStatus = "CANCELLED";
  order.isCancelled = true;
  order.cancelledAt = new Date();
  order.cancelledBy = "USER";
  order.cancelReason = reason || "";

  for (const item of order.orderItems) {
    const product = await Product.findById(item.product);

    if (!product) continue;

    if (product.hasSizes) {
      const selectedSize = product.sizes.find(
        (size) => size.size === item.size,
      );

      if (selectedSize) {
        selectedSize.stock += item.quantity;
      }

      product.stock += item.quantity;
    } else {
      product.stock += item.quantity;
    }

    product.soldCount -= item.quantity;

    if (product.soldCount < 0) {
      product.soldCount = 0;
    }

    await product.save();
  }

  order.statusHistory.push({
    status: "CANCELLED",
    updatedBy: "USER",
  });

  // ======================================
  // REFUND
  // ======================================

  // Wallet Refund
  if (order.walletUsed > 0) {
    await creditWallet({
      userId: order.user,
      amount: order.walletUsed,
      description: `Refund for cancelled order ${order._id}`,
      orderId: order._id,
    });
  }

  // Card Refund
  if (order.cardPaid > 0) {
    order.refundStatus = "PENDING";
  } else if (order.walletUsed > 0) {
    order.refundStatus = "COMPLETED";
    order.paymentStatus = "REFUNDED";
    order.refundedAt = new Date();
  } else {
    order.refundStatus = "NONE";
  }

  await order.save();

  getIO().to(`user_${order.user}`).emit("order-status-updated", {
    orderId: order._id,
    status: order.orderStatus,
  });

  const orderRef = order.orderNumber || order._id;

  await createNotification({
    recipient: order.user,
    title: "Order Cancelled",
    message: `Your order ${orderRef} has been cancelled.`,
    type: "ORDER",
    relatedOrder: order._id,
  });

  return res.status(200).json({
    success: true,
    message:
      order.paymentMethod === "COD"
        ? "Order cancelled successfully."
        : "Order cancelled successfully. Refund will be processed shortly.",
    order,
  });
});

//ADMIN
export const getAllOrders = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const totalOrders = await Order.countDocuments();

  const orders = await Order.find()
    .populate("user", "firstName lastName email")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return res.status(200).json({
    success: true,
    page,
    totalPages: Math.ceil(totalOrders / limit),
    totalOrders,
    orders,
  });
});

export const getAdminOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "firstName lastName email phone",
  );

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  return res.status(200).json({
    success: true,
    order,
  });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  if (order.orderStatus === "CANCELLED") {
    return res.status(400).json({
      success: false,
      message: "Cancelled orders cannot be updated.",
    });
  }

  if (order.orderStatus === "DELIVERED") {
    return res.status(400).json({
      success: false,
      message: "Order is already delivered.",
    });
  }

  const nextStatus = statusFlow[order.orderStatus];

  if (orderStatus !== nextStatus) {
    return res.status(400).json({
      success: false,
      message: `Next allowed status is ${nextStatus}.`,
    });
  }

  order.orderStatus = orderStatus;

  if (orderStatus === "DELIVERED") {
    order.deliveredAt = new Date();

    if (order.paymentMethod === "COD") {
      order.paymentStatus = "PAID";
    }
  }

  order.statusHistory.push({
    status: orderStatus,
    updatedBy: "ADMIN",
  });

  await order.save();

  console.log("Emitting to room:", `user_${order.user}`);
  console.log({
    orderId: order._id.toString(),
    status: order.orderStatus,
  });

  getIO().to(`user_${order.user}`).emit("order-status-updated", {
    orderId: order._id,
    status: order.orderStatus,
  });

  const orderRef = order.orderNumber || order._id;

  await createNotification({
    recipient: order.user,
    title: `Order ${order.orderStatus.replace(/_/g, " ")}`,
    message: `Your order ${orderRef} is now ${order.orderStatus
      .replaceAll("_", " ")
      .toLowerCase()}.`,
    type: "ORDER",
    relatedOrder: order._id,
  });

  return res.status(200).json({
    success: true,
    message: "Order status updated successfully.",
    order,
    nextStatus: statusFlow[order.orderStatus] || null,
  });
});

export const processRefund = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found.",
    });
  }

  if (order.paymentMethod === "COD") {
    return res.status(400).json({
      success: false,
      message: "COD orders cannot be refunded through Stripe.",
    });
  }

  if (order.paymentStatus !== "PAID") {
    return res.status(400).json({
      success: false,
      message: "Only paid orders can be refunded.",
    });
  }

  if (order.refundStatus === "COMPLETED") {
    return res.status(400).json({
      success: false,
      message: "Order has already been refunded.",
    });
  }

  order.refundStatus = "PROCESSING";

  await order.save();

  try {
    // ======================================
    // Refund to Wallet Only
    // ======================================

    if (order.cardPaid > 0) {
      await creditWallet({
        userId: order.user,
        amount: order.cardPaid,
        description: `Refund for Order ${order.orderNumber || order._id}`,
        orderId: order._id,
      });
    }

    order.refundStatus = "COMPLETED";
    order.paymentStatus = "REFUNDED";
    order.refundedAt = new Date();

    await order.save();

    await createNotification({
      recipient: order.user,
      title: "Refund Processed",
      message: `Your refund for order ${order._id} has been processed successfully.`,
      type: "REFUND",
      relatedOrder: order._id,
    });

    return res.status(200).json({
      success: true,
      message: "Refund processed successfully.",
      order,
    });
  } catch (error) {
    order.refundStatus = "FAILED";

    await order.save();

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

export const returnOrder = asyncHandler(async (req, res) => {
  const { reason } = req.body;

  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found.",
    });
  }

  if (order.orderStatus !== "DELIVERED") {
    return res.status(400).json({
      success: false,
      message: "Only delivered orders can be returned.",
    });
  }

  // ======================================
  // Return allowed only within 7 days
  // ======================================

  const deliveredAt = order.deliveredAt;

  if (!deliveredAt) {
    return res.status(400).json({
      success: false,
      message: "Delivery date not found.",
    });
  }

  const settings = await getStoreSettings();

  if (!settings.returns.returnEnabled) {
    return res.status(400).json({
      success: false,
      message: "Returns are currently disabled.",
    });
  }

  const RETURN_WINDOW_DAYS = settings.order.returnWindowDays;

  const daysSinceDelivery = Math.floor(
    (Date.now() - deliveredAt.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysSinceDelivery > RETURN_WINDOW_DAYS) {
    return res.status(400).json({
      success: false,
      message: `Return request period has expired. Returns are allowed only within ${RETURN_WINDOW_DAYS} days of delivery.`,
    });
  }

  order.orderStatus = "RETURN_REQUESTED";

  order.returnReason = reason;

  order.returnRequestedAt = new Date();

  order.statusHistory.push({
    status: "RETURN_REQUESTED",
    updatedBy: "USER",
  });

  await order.save();

  getIO().to(`user_${order.user}`).emit("order-status-updated", {
    orderId: order._id,
    status: order.orderStatus,
  });

  const orderRef = order.orderNumber || order._id;

  await createNotification({
    recipient: order.user,
    title: "Return Request Submitted",
    message: `Your return request for order ${orderRef} has been submitted.`,
    type: "RETURN",
    relatedOrder: order._id,
  });

  return res.status(200).json({
    success: true,
    message: "Return request submitted successfully.",
    order,
  });
});

export const getReturnById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "firstName lastName email phone",
  );

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Return request not found.",
    });
  }

  return res.status(200).json({
    success: true,
    order,
  });
});

export const requestReplacement = asyncHandler(async (req, res) => {
  console.log("requestReplacement controller called");
  const { reason, replacementSize, orderItemId } = req.body;

  console.log("BODY:", req.body);

  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found.",
    });
  }

  if (order.orderStatus !== "DELIVERED") {
    return res.status(400).json({
      success: false,
      message: "Only delivered orders can request replacement.",
    });
  }

  // ======================================
  // Replacement allowed only within 7 days
  // ======================================

  if (!order.deliveredAt) {
    return res.status(400).json({
      success: false,
      message: "Delivery date not found.",
    });
  }

  const settings = await getStoreSettings();

  if (!settings.returns.replacementEnabled) {
    return res.status(400).json({
      success: false,
      message: "Replacement requests are currently disabled.",
    });
  }

  const RETURN_WINDOW_DAYS = settings.order.returnWindowDays;

  const daysSinceDelivery = Math.floor(
    (Date.now() - order.deliveredAt.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysSinceDelivery > RETURN_WINDOW_DAYS) {
    return res.status(400).json({
      success: false,
      message: `Replacement request period has expired. Replacements are allowed only within ${RETURN_WINDOW_DAYS} days of delivery.`,
    });
  }

  // ======================================
  // Validate Replacement Size
  // ======================================

  const orderItem = order.orderItems.find(
    (item) => item._id.toString() === orderItemId,
  );

  if (!orderItem) {
    return res.status(404).json({
      success: false,
      message: "Order item not found.",
    });
  }

  const product = await Product.findById(orderItem.product);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  if (product.hasSizes) {
    if (!replacementSize) {
      return res.status(400).json({
        success: false,
        message: "Please select a replacement size.",
      });
    }

    const selectedSize = product.sizes.find(
      (size) => size.size === replacementSize,
    );

    if (!selectedSize) {
      return res.status(400).json({
        success: false,
        message: "Selected size is not available.",
      });
    }

    if (selectedSize.stock <= 0) {
      return res.status(400).json({
        success: false,
        message: "Selected size is out of stock.",
      });
    }
  }

  // ======================================
  // Update Order
  // ======================================

  order.orderStatus = "REPLACEMENT_REQUESTED";

  order.replacementReason = reason;

  order.replacementOrderItem = orderItem._id;

  if (product.hasSizes) {
    order.replacementSize = replacementSize;
  }
  order.replacementRequestedAt = new Date();

  order.statusHistory.push({
    status: "REPLACEMENT_REQUESTED",
    updatedBy: "USER",
  });

  await order.save();

  getIO().to(`user_${order.user}`).emit("order-status-updated", {
    orderId: order._id,
    status: order.orderStatus,
  });

  const orderRef = order.orderNumber || order._id;

  await createNotification({
    recipient: order.user,
    title: "Replacement Requested",
    message: `Your replacement request for order ${orderRef} has been submitted.`,
    type: "RETURN",
    relatedOrder: order._id,
  });

  return res.status(200).json({
    success: true,
    message: "Replacement request submitted successfully.",
    order,
  });
});

export const getAllReturnRequests = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    orderStatus: {
      $in: [
        "RETURN_REQUESTED",
        "RETURN_APPROVED",
        "RETURN_COMPLETED",
        "RETURN_REJECTED",

        "REPLACEMENT_REQUESTED",
        "REPLACEMENT_APPROVED",
        "REPLACEMENT_REJECTED",
        "REPLACEMENT_SHIPPED",
        "REPLACEMENT_DELIVERED",
      ],
    },
  })
    .populate("user", "firstName lastName email phone")
    .sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    totalRequests: orders.length,
    orders,
  });
});

export const updateReturnRequest = asyncHandler(async (req, res) => {
  const { action } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found.",
    });
  }

  switch (action) {
    // ======================================
    // APPROVE RETURN
    // ======================================
    case "APPROVE_RETURN":
      if (order.orderStatus !== "RETURN_REQUESTED") {
        return res.status(400).json({
          success: false,
          message: "Return request not found.",
        });
      }

      order.orderStatus = "RETURN_APPROVED";

      order.statusHistory.push({
        status: "RETURN_APPROVED",
        updatedBy: "ADMIN",
      });

      break;

    // ======================================
    // COMPLETE RETURN
    // ======================================
    case "COMPLETE_RETURN":
      if (order.orderStatus !== "RETURN_APPROVED") {
        return res.status(400).json({
          success: false,
          message: "Return has not been approved yet.",
        });
      }

      // ======================================
      // Restore Product Stock
      // ======================================
      for (const item of order.orderItems) {
        const product = await Product.findById(item.product);

        if (!product) continue;

        if (product.hasSizes) {
          const selectedSize = product.sizes.find(
            (size) => size.size === item.size,
          );

          if (selectedSize) {
            selectedSize.stock += item.quantity;
          }
        }

        product.stock += item.quantity;

        product.soldCount = Math.max(0, product.soldCount - item.quantity);

        await product.save();
      }

      // ======================================
      // Refund To Wallet
      // ======================================
      await creditWallet({
        userId: order.user,
        amount: order.totalPrice,
        description: `Refund for Order ${order._id}`,
        orderId: order._id,
      });

      // ======================================
      // Update Order
      // ======================================
      order.orderStatus = "RETURN_COMPLETED";

      order.paymentStatus = "REFUNDED";

      order.refundStatus = "COMPLETED";

      order.refundedAt = new Date();

      order.statusHistory.push({
        status: "RETURN_COMPLETED",
        updatedBy: "ADMIN",
      });

      break;

    // ======================================
    // REJECT RETURN
    // ======================================
    case "REJECT_RETURN":
      if (order.orderStatus !== "RETURN_REQUESTED") {
        return res.status(400).json({
          success: false,
          message: "Return request not found.",
        });
      }

      order.orderStatus = "DELIVERED";

      order.statusHistory.push({
        status: "RETURN_REJECTED",
        updatedBy: "ADMIN",
      });

      break;

    // ======================================
    // APPROVE REPLACEMENT
    // ======================================
    case "APPROVE_REPLACEMENT": {
      if (order.orderStatus !== "REPLACEMENT_REQUESTED") {
        return res.status(400).json({
          success: false,
          message: "Replacement request not found.",
        });
      }

      const replacementItem = order.orderItems.find(
        (item) => item._id.toString() === order.replacementOrderItem.toString(),
      );

      if (!replacementItem) {
        return res.status(404).json({
          success: false,
          message: "Replacement product not found.",
        });
      }

      const product = await Product.findById(replacementItem.product);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      // Reserve Stock
      if (product.hasSizes) {
        const replacementSize = product.sizes.find(
          (size) => size.size === order.replacementSize,
        );

        if (!replacementSize) {
          return res.status(400).json({
            success: false,
            message: "Replacement size not found.",
          });
        }

        if (replacementSize.stock < replacementItem.quantity) {
          return res.status(400).json({
            success: false,
            message: "Replacement size is out of stock.",
          });
        }

        replacementSize.stock -= replacementItem.quantity;
      } else {
        if (product.stock < replacementItem.quantity) {
          return res.status(400).json({
            success: false,
            message: "Product is out of stock.",
          });
        }

        product.stock -= replacementItem.quantity;
      }

      await product.save();

      order.orderStatus = "REPLACEMENT_APPROVED";

      order.statusHistory.push({
        status: "REPLACEMENT_APPROVED",
        updatedBy: "ADMIN",
      });

      break;
    }
    // ======================================
    // SHIP REPLACEMENT
    // ======================================
    case "SHIP_REPLACEMENT":
      if (order.orderStatus !== "REPLACEMENT_APPROVED") {
        return res.status(400).json({
          success: false,
          message: "Replacement has not been approved yet.",
        });
      }

      order.orderStatus = "REPLACEMENT_SHIPPED";

      order.statusHistory.push({
        status: "REPLACEMENT_SHIPPED",
        updatedBy: "ADMIN",
      });

      break;

    // ======================================
    // DELIVER REPLACEMENT
    // ======================================
    case "DELIVER_REPLACEMENT":
      if (order.orderStatus !== "REPLACEMENT_SHIPPED") {
        return res.status(400).json({
          success: false,
          message: "Replacement has not been shipped yet.",
        });
      }

      const replacementItem = order.orderItems.find(
        (item) => item._id.toString() === order.replacementOrderItem.toString(),
      );

      if (!replacementItem) {
        return res.status(404).json({
          success: false,
          message: "Replacement product not found.",
        });
      }

      const product = await Product.findById(replacementItem.product);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      // ======================================
      // Customer returned old product
      // Restore old stock
      // ======================================

      if (product.hasSizes) {
        const oldSize = product.sizes.find(
          (size) => size.size === replacementItem.size,
        );

        if (oldSize) {
          oldSize.stock += replacementItem.quantity;
        }
      } else {
        product.stock += replacementItem.quantity;
      }

      product.soldCount = Math.max(
        0,
        product.soldCount - replacementItem.quantity,
      );

      await product.save();

      order.orderStatus = "REPLACEMENT_DELIVERED";

      order.statusHistory.push({
        status: "REPLACEMENT_DELIVERED",
        updatedBy: "ADMIN",
      });

      break;

    // ======================================
    // REJECT REPLACEMENT
    // ======================================
    case "REJECT_REPLACEMENT":
      if (order.orderStatus !== "REPLACEMENT_REQUESTED") {
        return res.status(400).json({
          success: false,
          message: "Replacement request not found.",
        });
      }

      order.orderStatus = "DELIVERED";

      order.statusHistory.push({
        status: "REPLACEMENT_REJECTED",
        updatedBy: "ADMIN",
      });

      break;

    default:
      return res.status(400).json({
        success: false,
        message: "Invalid action.",
      });
  }

  await order.save();

  getIO().to(`user_${order.user}`).emit("order-status-updated", {
    orderId: order._id,
    status: order.orderStatus,
  });

  const orderRef = order.orderNumber || order._id;

  const notificationMap = {
    APPROVE_RETURN: {
      title: "Return Approved",
      message: `Your return request for order ${orderRef} has been approved.`,
    },

    COMPLETE_RETURN: {
      title: "Return Completed",
      message: `Your return for order ${orderRef} has been completed. ₹${order.totalPrice} has been credited to your wallet.`,
    },

    REJECT_RETURN: {
      title: "Return Rejected",
      message: `Your return request for order ${orderRef} has been rejected.`,
    },

    APPROVE_REPLACEMENT: {
      title: "Replacement Approved",
      message: `Your replacement request for order ${orderRef} has been approved.`,
    },

    SHIP_REPLACEMENT: {
      title: "Replacement Shipped",
      message: `Your replacement order ${orderRef} has been shipped.`,
    },

    DELIVER_REPLACEMENT: {
      title: "Replacement Delivered",
      message: `Your replacement order ${orderRef} has been delivered.`,
    },

    REJECT_REPLACEMENT: {
      title: "Replacement Rejected",
      message: `Your replacement request for order ${orderRef} has been rejected.`,
    },
  };

  await createNotification({
    recipient: order.user,
    title: notificationMap[action].title,
    message: notificationMap[action].message,
    type: "RETURN",
    relatedOrder: order._id,
  });

  return res.status(200).json({
    success: true,
    message: "Request updated successfully.",
    order,
  });
});
