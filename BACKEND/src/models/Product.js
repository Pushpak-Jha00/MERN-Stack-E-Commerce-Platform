import mongoose from "mongoose";
import slugify from "slugify";

const imageSchema = new mongoose.Schema(
  {
    public_id: {
      type: String,
      required: true,
    },

    url: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const sizeSchema = new mongoose.Schema(
  {
    size: {
      type: String,
      required: true,
      trim:true
      // enum: ["XS", "S", "M", "L", "XL", "XXL"],
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const colorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    code: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const replacementSchema = new mongoose.Schema(
  {
    allowed: {
      type: Boolean,
      default: false,
    },

    days: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    mrp: {
      type: Number,
      required: true,
      min: 0,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discount: {
      type: Number,
      default: 0,
    },

    images: [imageSchema],

    hasSizes: {
      type: Boolean,
      default: false,
    },

    sizes: [sizeSchema],

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },

    colors: [colorSchema],

    tags: {
      type: [String],
      enum: ["SALE", "FEATURED"],
      default: [],
    },

    featuredOrder: {
      type: Number,
      default: 0,
    },

    replacement: replacementSchema,

    averageRating: {
      type: Number,
      default: 0,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },

    soldCount: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);


productSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
    });
  }
});

productSchema.pre("save", function (next) {
  if (this.mrp > 0) {
    this.discount = Math.round(
      ((this.mrp - this.price) / this.mrp) * 100
    );
  }
});


const Product = mongoose.model("Product", productSchema);

export default Product;