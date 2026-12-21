import { z } from "zod";

// ======================================
// Base Schema
// ======================================

const bannerSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(100, "Title must be less than 100 characters."),

  subtitle: z.string().trim().max(150).optional(),

  description: z.string().trim().max(500).optional(),

  buttonText: z.string().trim().max(30).optional(),

  redirectUrl: z.string().trim().optional(),

  displayOrder: z.coerce
    .number()
    .int()
    .min(0, "Display order cannot be negative.")
    .optional(),

  startDate: z.coerce.date(),

  endDate: z.coerce.date().nullable().optional(),

  isActive: z.coerce.boolean().optional(),
});

// ======================================
// Create
// ======================================

export const createBannerValidation = bannerSchema.refine(
  (data) => {
    if (!data.endDate) return true;

    return data.endDate > data.startDate;
  },
  {
    message: "End date must be after start date.",
    path: ["endDate"],
  },
);

// ======================================
// Update
// ======================================

export const updateBannerValidation = bannerSchema.partial().refine(
  (data) => {
    if (!data.startDate || !data.endDate) return true;

    return data.endDate > data.startDate;
  },
  {
    message: "End date must be after start date.",
    path: ["endDate"],
  },
);
