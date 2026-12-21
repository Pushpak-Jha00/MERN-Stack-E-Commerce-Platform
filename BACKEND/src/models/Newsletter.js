import mongoose from "mongoose";

const newsletterSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    isSubscribed: {
      type: Boolean,
      default: true,
    },

    subscribedAt: {
      type: Date,
      default: Date.now,
    },

    unsubscribedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// newsletterSchema.index({
//   email: 1,
// });

newsletterSchema.index({
  isSubscribed: 1,
});

const Newsletter = mongoose.model("Newsletter", newsletterSchema);

export default Newsletter;
