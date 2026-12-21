import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    // ======================================
    // Basic Information
    // ======================================

    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    // ======================================
    // Button
    // ======================================

    buttonText: {
      type: String,
      default: "",
      trim: true,
    },

    redirectUrl: {
      type: String,
      default: "",
      trim: true,
    },

    // ======================================
    // Images
    // ======================================

    image: {
      url: {
        type: String,
        default: "",
      },

      public_id: {
        type: String,
        default: "",
      },
    },

    mobileImage: {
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
    // Display
    // ======================================

    displayOrder: {
      type: Number,
      default: 0,
      min: 0,
    },

    startDate: {
      type: Date,
      default: Date.now,
    },

    endDate: {
      type: Date,
      default: null,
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

bannerSchema.index({
  isDeleted: 1,
  isActive: 1,
  displayOrder: 1,
});

bannerSchema.index({
  startDate: 1,
  endDate: 1,
});

const Banner = mongoose.model("Banner", bannerSchema);

export default Banner;
