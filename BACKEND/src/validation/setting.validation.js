import { z } from "zod";

// ======================================
// Reusable Validators
// ======================================

const optionalEmail = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || z.string().email().safeParse(value).success,
    {
      message: "Please enter a valid store email",
    },
  );

const optionalPhone = z
  .string()
  .trim()
  .refine((value) => value === "" || /^[6-9]\d{9}$/.test(value), {
    message: "Please enter a valid support phone number",
  });

// ======================================
// Update Settings Validation
// ======================================

export const updateSettingsValidation = z.object({
  general: z
    .object({
      storeName: z
        .string()
        .trim()
        .min(2, "Store name must be at least 2 characters")
        .max(100, "Store name must be less than 100 characters"),

      storeEmail: optionalEmail,

      supportPhone: optionalPhone,

      supportAddress: z
        .string()
        .trim()
        .max(500, "Support address must be less than 500 characters"),
    })
    .optional(),

  order: z
    .object({
      gstPercentage: z
        .number()
        .min(0, "GST percentage cannot be negative")
        .max(100, "GST percentage cannot exceed 100"),

      deliveryCharge: z.number().min(0, "Delivery charge cannot be negative"),

      freeDeliveryAmount: z
        .number()
        .min(0, "Free delivery amount cannot be negative"),

      returnWindowDays: z
        .number()
        .int("Return window must be an integer")
        .min(1, "Return window must be at least 1 day"),
    })
    .optional(),

  payment: z
    .object({
      codEnabled: z.boolean(),

      stripeEnabled: z.boolean(),

      walletEnabled: z.boolean(),
    })
    .optional(),

  returns: z
    .object({
      returnEnabled: z.boolean(),

      replacementEnabled: z.boolean(),
    })
    .optional(),

  social: z
    .object({
      facebook: z.string().trim(),

      instagram: z.string().trim(),

      twitter: z.string().trim(),

      linkedin: z.string().trim(),

      youtube: z.string().trim(),
    })
    .optional(),

  seo: z
    .object({
      title: z
        .string()
        .trim()
        .max(100, "SEO title must be less than 100 characters"),

      description: z
        .string()
        .trim()
        .max(300, "SEO description must be less than 300 characters"),

      keywords: z.string().trim(),
    })
    .optional(),
});
