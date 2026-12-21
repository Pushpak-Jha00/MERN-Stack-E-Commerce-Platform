import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    // ======================================
    // Offer Type
    // ======================================

    offerType: {
      type: String,
      enum: ["PRODUCT", "CATEGORY", "BRAND", "STORE"],
      required: true,
    },

    // ======================================
    // Discount
    // ======================================

    discountType: {
      type: String,
      enum: ["PERCENTAGE", "FIXED"],
      required: true,
    },

    discountValue: {
      type: Number,
      required: true,
      min: 1,
    },

    maximumDiscount: {
      type: Number,
      default: 0,
      min: 0,
    },

    // ======================================
    // Offer Target
    // ======================================

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },

    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      default: null,
    },

    // ======================================
    // Schedule
    // ======================================

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    // ======================================
    // Priority
    // ======================================

    priority: {
      type: Number,
      default: 0,
      min: 0,
    },

    // ======================================
    // Banner
    // ======================================

    bannerImage: {
      url: {
        type: String,
        default: "",
      },

      public_id: {
        type: String,
        default: "",
      },
    },

    // ======================================
    // Status
    // ======================================

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    // ======================================
    // Audit
    // ======================================

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// ======================================
// Indexes
// ======================================

// Main Admin Queries
offerSchema.index({
  isDeleted: 1,
  isActive: 1,
  offerType: 1,
});

// Active Offer Queries
offerSchema.index({
  isDeleted: 1,
  isActive: 1,
  startDate: 1,
  endDate: 1,
});

// Priority Queries
offerSchema.index({
  priority: -1,
});

const Offer = mongoose.model("Offer", offerSchema);

export default Offer;
