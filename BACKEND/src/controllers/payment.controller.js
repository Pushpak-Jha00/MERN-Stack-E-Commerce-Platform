import stripe from "../config/stripe.js";
import env from "../config/env.js";

import Cart from "../models/Cart.js";
import Address from "../models/Address.js";
import Coupon from "../models/Coupon.js";
import CouponUsage from "../models/CouponUsage.js";

import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Wallet from "../models/Wallet.js";

import { debitWallet } from "../utils/wallet.js";

import asyncHandler from "../utils/asyncHadler.js";

import PendingPayment from "../models/PendingPayment.js";

import generateOrderNumber from "../utils/generateOrderNumber.js";

// import {
//   DELIVERY_CHARGE,
//   FREE_DELIVERY_AMOUNT,
//   GST_PERCENTAGE,
// } from "../constants/order.constants.js";

import { getStoreSettings } from "../utils/settings.js";

import { createNotification } from "../utils/notification.js";

export const createCheckoutSession = asyncHandler(async (req, res) => {
  const { addressId, couponCode, useWallet = false } = req.body;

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

  const orderItems = [];

  let subTotal = 0;
  let couponDiscount = 0;
  let appliedCoupon = null;

  for (const item of cart.items) {
    const product = item.product;

    // Product Validation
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

    // Stock validation will go here

    const itemTotal = product.price * item.quantity;
    subTotal += itemTotal;

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || "",
      price: product.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
    });
  }

  // ======================================
  // COUPON VALIDATION
  // ======================================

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

  const settings = await getStoreSettings();

  if (!settings.payment.stripeEnabled) {
    return res.status(400).json({
      success: false,
      message: "Card payments are currently unavailable.",
    });
  }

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
  let cardPaid = 0;

  if (useWallet) {
    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    if (wallet && wallet.balance > 0) {
      walletUsed = Math.min(wallet.balance, totalPrice);

      payableAmount = Number((totalPrice - walletUsed).toFixed(2));
    }
  }

  cardPaid = payableAmount;

  const stripeLineItems = [
    {
      price_data: {
        currency: "inr",
        product_data: {
          name: "Order Payment",
        },
        unit_amount: Math.round(cardPaid * 100),
      },
      quantity: 1,
    },
  ];

  const pendingPayment = await PendingPayment.create({
    user: req.user._id,

    address: {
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

    orderItems,

    paymentMethod: "CARD",

    couponCode: appliedCoupon ? appliedCoupon.code : "",

    couponDiscount,

    subTotal,

    deliveryCharge,

    gst,

    totalPrice,

    walletUsed,

    cardPaid,

    payableAmount,

    useWallet,
  });

  // ===============================
  // WALLET ONLY PAYMENT
  // ===============================

  if (payableAmount === 0) {
    const order = await Order.create({
      user: req.user._id,

      orderNumber: generateOrderNumber(),

      orderItems,

      shippingAddress: pendingPayment.address,

      paymentMethod: "CARD",

      paymentStatus: "PAID",

      orderStatus: "PLACED",

      statusHistory: [
        {
          status: "PLACED",
          updatedBy: "SYSTEM",
        },
      ],

      coupon: pendingPayment.couponCode,

      couponDiscount: pendingPayment.couponDiscount,

      subTotal: pendingPayment.subTotal,

      deliveryCharge: pendingPayment.deliveryCharge,

      gst: pendingPayment.gst,

      totalPrice: pendingPayment.totalPrice,

      walletUsed,

      cardPaid: 0,

      payableAmount: 0,
    });

    await debitWallet({
      userId: req.user._id,
      amount: walletUsed,
      description: `Payment for Order ${order._id}`,
      orderId: order._id,
    });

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

    if (appliedCoupon) {
      await CouponUsage.create({
        coupon: appliedCoupon._id,
        user: req.user._id,
        order: order._id,
      });

      appliedCoupon.usedCount += 1;

      await appliedCoupon.save();
    }

    cart.items = [];

    await cart.save();

    await createNotification({
      recipient: order.user,
      title: "Order Placed",
      message: `Your order ${order._id} has been placed successfully.`,
      type: "ORDER",
      relatedOrder: order._id,
    });

    await PendingPayment.findByIdAndDelete(pendingPayment._id);

    return res.status(200).json({
      success: true,
      walletOnly: true,
      order,
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",

    payment_method_types: ["card"],

    line_items: stripeLineItems,

    success_url: `${env.CLIENT_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,

    cancel_url: `${env.CLIENT_URL}/payment/cancel`,

    customer_email: req.user.email,

    metadata: {
      pendingPaymentId: pendingPayment._id.toString(),
    },
  });

  await pendingPayment.save();

  return res.status(200).json({
    success: true,
    url: session.url,
  });
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const { sessionId } = req.body;

  if (!sessionId) {
    return res.status(400).json({
      success: false,
      message: "Session ID is required.",
    });
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status !== "paid") {
    return res.status(400).json({
      success: false,
      message: "Payment not completed.",
    });
  }

  const pendingPaymentId = session.metadata.pendingPaymentId;

  const pendingPayment = await PendingPayment.findById(pendingPaymentId);

  if (!pendingPayment) {
    return res.status(404).json({
      success: false,
      message: "Pending payment not found.",
    });
  }

  const existingOrder = await Order.findOne({
    stripeSessionId: session.id,
  });

  if (existingOrder) {
    return res.status(200).json({
      success: true,
      message: "Order already exists.",
      order: existingOrder,
    });
  }

  const order = await Order.create({
    user: pendingPayment.user,

    orderNumber: generateOrderNumber(),

    orderItems: pendingPayment.orderItems,

    shippingAddress: pendingPayment.address,

    paymentMethod: pendingPayment.paymentMethod,

    paymentStatus: "PAID",

    orderStatus: "PLACED",

    statusHistory: [
      {
        status: "PLACED",
        updatedBy: "SYSTEM",
      },
    ],

    coupon: pendingPayment.couponCode || "",

    couponDiscount: pendingPayment.couponDiscount,

    subTotal: pendingPayment.subTotal,

    deliveryCharge: pendingPayment.deliveryCharge,

    gst: pendingPayment.gst,

    totalPrice: pendingPayment.totalPrice,

    walletUsed: pendingPayment.walletUsed,

    cardPaid: pendingPayment.cardPaid,

    payableAmount: pendingPayment.payableAmount,

    stripeSessionId: session.id,

    paymentIntentId: session.payment_intent,
  });

  // Debit wallet after successful Stripe payment
  if (pendingPayment.walletUsed > 0) {
    await debitWallet({
      userId: pendingPayment.user,
      amount: pendingPayment.walletUsed,
      description: `Payment for Order ${order._id}`,
      orderId: order._id,
    });
  }

  for (const item of pendingPayment.orderItems) {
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

  if (pendingPayment.couponCode) {
    const coupon = await Coupon.findOne({
      code: pendingPayment.couponCode,
    });

    if (coupon) {
      await CouponUsage.create({
        coupon: coupon._id,
        user: pendingPayment.user,
        order: order._id,
      });

      coupon.usedCount += 1;

      await coupon.save();
    }
  }

  const cart = await Cart.findOne({
    user: pendingPayment.user,
  });

  if (cart) {
    cart.items = [];

    await cart.save();
  }

  await PendingPayment.findByIdAndDelete(pendingPayment._id);

  return res.status(200).json({
    success: true,
    message: "Payment verified successfully.",
    order,
  });
});

export const stripeWebhook = asyncHandler(async (req, res) => {
  const signature = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    // Here we'll create the order
  }

  return res.status(200).json({
    received: true,
  });
});
