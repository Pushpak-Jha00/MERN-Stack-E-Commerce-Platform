import { z } from "zod";

// ======================================
// ObjectId
// ======================================

const objectId = z.preprocess(
  (value) => {
    if (value === "") {
      return undefined;
    }

    return value;
  },
  z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid ID")
    .optional(),
);

// ======================================
// Base Schema
// ======================================

const offerSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(100, "Title must be less than 100 characters."),

  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(
      /^[a-z0-9-]+$/,
      "Slug can contain only lowercase letters, numbers and hyphens.",
    ),

  description: z.string().trim().optional().default(""),

  offerType: z.enum(["PRODUCT", "CATEGORY", "BRAND", "STORE"]),

  discountType: z.enum(["PERCENTAGE", "FIXED"]),

  discountValue: z.coerce
    .number()
    .positive("Discount value must be greater than 0."),

  maximumDiscount: z.coerce.number().min(0).default(0),

  product: objectId,

  category: objectId,

  brand: objectId,

  startDate: z.coerce.date(),

  endDate: z.coerce.date(),

  priority: z.coerce.number().int().min(1).max(100).default(1),

  isActive: z.coerce.boolean().default(true),
});

// ======================================
// Create Validation
// ======================================

export const createOfferValidation = offerSchema.superRefine((data, ctx) => {
  // End Date

  if (data.endDate <= data.startDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["endDate"],
      message: "End date must be after start date.",
    });
  }

  // Product Offer

  if (data.offerType === "PRODUCT" && !data.product) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["product"],
      message: "Product is required.",
    });
  }

  // Category Offer

  if (data.offerType === "CATEGORY" && !data.category) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["category"],
      message: "Category is required.",
    });
  }

  // Brand Offer

  if (data.offerType === "BRAND" && !data.brand) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["brand"],
      message: "Brand is required.",
    });
  }
});

// ======================================
// Update Validation
// ======================================

export const updateOfferValidation = offerSchema
  .partial()
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate && data.endDate <= data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date must be after start date.",
      });
    }

    if (data.offerType === "PRODUCT" && !data.product) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["product"],
        message: "Product is required.",
      });
    }

    if (data.offerType === "CATEGORY" && !data.category) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["category"],
        message: "Category is required.",
      });
    }

    if (data.offerType === "BRAND" && !data.brand) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["brand"],
        message: "Brand is required.",
      });
    }
  });

// ======================================
// Status Validation
// ======================================

export const updateOfferStatusValidation = z.object({
  isActive: z.coerce.boolean(),
});
