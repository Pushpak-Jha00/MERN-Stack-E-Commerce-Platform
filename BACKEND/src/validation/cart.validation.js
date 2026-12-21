import { z } from "zod";

export const addToCartValidation = z.object({
  product: z.string(),

  quantity: z.coerce
    .number()
    .min(1, "Quantity must be at least 1"),

  size: z.string().optional(),

  color: z.string().optional(),
});

export const updateCartValidation = z.object({
  product: z.string(),

  quantity: z.coerce
    .number()
    .min(1, "Quantity must be at least 1"),

  size: z.string().optional(),

  color: z.string().optional(),
});

export const removeCartValidation = z.object({
  product: z.string(),

  size: z.string().optional(),

  color: z.string().optional(),
});