import { z } from "zod";

export const createReviewValidation = z.object({
  product: z.string().min(1, "Product ID is required."),

  rating: z.coerce
    .number()
    .min(1, "Rating must be at least 1.")
    .max(5, "Rating cannot be greater than 5."),

  comment: z
    .string()
    .trim()
    .min(1, "Comment is required.")
    .max(1000, "Comment cannot exceed 1000 characters."),
});

export const updateReviewValidation = z.object({
  rating: z.coerce
    .number()
    .min(1, "Rating must be at least 1.")
    .max(5, "Rating cannot be greater than 5."),

  comment: z
    .string()
    .trim()
    .min(1, "Comment is required.")
    .max(1000, "Comment cannot exceed 1000 characters."),
});