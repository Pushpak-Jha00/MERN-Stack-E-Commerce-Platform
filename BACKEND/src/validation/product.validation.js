import { z } from "zod";

export const createProductValidation = z
  .object({
    name: z.string().trim().min(3, "Product name is required"),

    description: z
      .string()
      .trim()
      .min(20, "Description should be at least 20 characters"),

    category: z.string(),

    brand: z.string(),

    mrp: z.coerce.number().positive("MRP must be greater than 0"),

    price: z.coerce.number().positive("Selling price must be greater than 0"),

    hasSizes: z.coerce.boolean(),

    stock: z.coerce.number().min(0).optional(),

    featuredOrder: z.coerce.number().default(0),

    replacement: z.object({
      allowed: z.boolean(),
      days: z.number(),
    }),

    tags: z
      .array(z.enum(["SALE", "FEATURED"]))
      .optional()
      .default([]),
  })
  .superRefine((data, ctx) => {
    if (!data.hasSizes && data.stock === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["stock"],
        message: "Stock is required for products without sizes.",
      });
    }
  });
