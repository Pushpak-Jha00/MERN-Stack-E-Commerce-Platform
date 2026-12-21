import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    general: {
      storeName: {
        type: String,
        default: "Fashion Store",
      },

      storeEmail: {
        type: String,
        default: "",
      },

      supportPhone: {
        type: String,
        default: "",
      },

      supportAddress: {
        type: String,
        default: "",
      },

      logo: {
        url: {
          type: String,
          default: "",
        },

        public_id: {
          type: String,
          default: "",
        },
      },

      favicon: {
        url: {
          type: String,
          default: "",
        },

        public_id: {
          type: String,
          default: "",
        },
      },
    },

    order: {
      gstPercentage: {
        type: Number,
        default: 5,
      },

      deliveryCharge: {
        type: Number,
        default: 60,
      },

      freeDeliveryAmount: {
        type: Number,
        default: 199,
      },

      returnWindowDays: {
        type: Number,
        default: 7,
      },
    },

    payment: {
      codEnabled: {
        type: Boolean,
        default: true,
      },

      stripeEnabled: {
        type: Boolean,
        default: true,
      },

      walletEnabled: {
        type: Boolean,
        default: true,
      },
    },

    returns: {
      returnEnabled: {
        type: Boolean,
        default: true,
      },

      replacementEnabled: {
        type: Boolean,
        default: true,
      },
    },

    social: {
      facebook: {
        type: String,
        default: "",
      },

      instagram: {
        type: String,
        default: "",
      },

      twitter: {
        type: String,
        default: "",
      },

      linkedin: {
        type: String,
        default: "",
      },

      youtube: {
        type: String,
        default: "",
      },
    },

    seo: {
      title: {
        type: String,
        default: "",
      },

      description: {
        type: String,
        default: "",
      },

      keywords: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  },
);

const Setting = mongoose.model("Setting", settingSchema);

export default Setting;
