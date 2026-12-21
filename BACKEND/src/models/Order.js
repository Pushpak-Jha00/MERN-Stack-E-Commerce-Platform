import mongoose from "mongoose";

// ======================================
// ORDER ITEM SCHEMA
// ======================================

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  image: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  quantity: {
    type: Number,
    required: true,
    min: 1,
  },

  size: {
    type: String,
    default: "",
  },

  color: {
    type: String,
    default: "",
  },
});

// ======================================
// SHIPPING ADDRESS SCHEMA
// ======================================

const shippingAddressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    alternatePhone: {
      type: String,
      default: "",
    },

    addressLine1: {
      type: String,
      required: true,
    },

    addressLine2: {
      type: String,
      default: "",
    },

    landmark: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      required: true,
    },

    postalCode: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);

// Update Order Model
const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      required: true,
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },

    updatedBy: {
      type: String,
      enum: ["USER", "ADMIN", "SYSTEM"],
      default: "SYSTEM",
    },
  },
  {
    _id: false,
  },
);

// ======================================
// ORDER SCHEMA
// ======================================

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    orderNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    orderItems: {
      type: [orderItemSchema],
      required: true,
    },

    shippingAddress: {
      type: shippingAddressSchema,
      required: true,
    },

    statusHistory: {
      type: [statusHistorySchema],
      default: [],
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "CARD", "UPI"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED", "REFUNDED"],
      default: "PENDING",
    },

    orderStatus: {
      type: String,
      enum: [
        "PLACED",
        "CONFIRMED",
        "PACKED",
        "SHIPPED",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED",

        "RETURN_REQUESTED",
        "RETURN_APPROVED",
        "RETURN_REJECTED",
        "RETURN_COMPLETED",

        "REPLACEMENT_REQUESTED",
        "REPLACEMENT_APPROVED",
        "REPLACEMENT_REJECTED",
        "REPLACEMENT_SHIPPED",
        "REPLACEMENT_DELIVERED",
      ],
      default: "PLACED",
    },
    refundId: {
      type: String,
      default: null,
    },

    refundedAt: {
      type: Date,
      default: null,
    },

    cardPaid: {
      type: Number,
      default: 0,
    },

    coupon: {
      type: String,
      default: "",
    },

    couponDiscount: {
      type: Number,
      default: 0,
    },

    subTotal: {
      type: Number,
      required: true,
    },

    deliveryCharge: {
      type: Number,
      default: 0,
    },

    gst: {
      type: Number,
      default: 0,
    },

    totalPrice: {
      type: Number,
      required: true,
    },

    walletUsed: {
      type: Number,
      default: 0,
    },

    payableAmount: {
      type: Number,
      default: 0,
    },

    stripeSessionId: {
      type: String,
      default: null,
    },

    paymentIntentId: {
      type: String,
      default: null,
    },

    isCancelled: {
      type: Boolean,
      default: false,
    },

    cancelledAt: Date,

    cancelledBy: {
      type: String,
      enum: ["USER", "ADMIN", ""],
      default: "",
    },

    cancelReason: {
      type: String,
      default: "",
    },

    isReturned: {
      type: Boolean,
      default: false,
    },

    returnReason: {
      type: String,
      default: "",
    },

    replacementReason: {
      type: String,
      default: "",
    },

    replacementSize: {
      type: String,
      default: "",
    },

    replacementOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
    },

    returnRequestedAt: {
      type: Date,
      default: null,
    },

    replacementRequestedAt: {
      type: Date,
      default: null,
    },

    replacementApprovedAt: {
      type: Date,
      default: null,
    },

    replacementShippedAt: {
      type: Date,
      default: null,
    },

    replacementDeliveredAt: {
      type: Date,
      default: null,
    },

    refundStatus: {
      type: String,
      enum: ["NONE", "PENDING", "PROCESSING", "COMPLETED", "FAILED"],
      default: "NONE",
    },

    estimatedDeliveryDate: Date,

    deliveredAt: Date,
  },
  {
    timestamps: true,
  },
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
