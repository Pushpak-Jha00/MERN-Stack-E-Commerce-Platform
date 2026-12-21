import mongoose from "mongoose";

const pendingPaymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    address: {
      type: Object,
      required: true,
    },

    orderItems: {
      type: Array,
      required: true,
    },

    paymentMethod: {
      type: String,
      default: "CARD",
    },

    couponCode: String,

    couponDiscount: Number,

    subTotal: Number,

    deliveryCharge: Number,

    gst: Number,

    totalPrice: Number,

    walletUsed: {
      type: Number,
      default: 0,
    },

    payableAmount: {
      type: Number,
      default: 0,
    },

    useWallet: {
      type: Boolean,
      default: false,
    },

    cardPaid: {
      type: Number,
      default: 0,
    },

    stripeSessionId: String,

    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
    },
  },
  {
    timestamps: true,
  },
);

pendingPaymentSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("PendingPayment", pendingPaymentSchema);
