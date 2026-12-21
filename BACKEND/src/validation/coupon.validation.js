import { z } from "zod";

export const createCouponValidation = z.object({
  code: z
    .string()
    .trim()
    .min(3)
    .max(20),

  description: z
    .string()
    .trim()
    .optional(),

  discountType: z.enum([
    "PERCENTAGE",
    "FIXED",
  ]),

  discountValue: z.coerce
    .number()
    .positive(),

  minimumOrderAmount: z.coerce
    .number()
    .min(0),

  maximumDiscount: z.coerce
    .number()
    .min(0),

  usageLimit: z.coerce
    .number()
    .min(0),

  perUserLimit: z.coerce
    .number()
    .min(1),

  startDate: z.string(),

  expiryDate: z.string(),
});