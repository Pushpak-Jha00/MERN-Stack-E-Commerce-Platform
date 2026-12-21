import { z } from "zod";

export const addWishlistValidation = z.object({
  product: z.string(),
});

export const moveWishlistValidation = z.object({
  product: z.string(),

  quantity: z.coerce
    .number()
    .min(1)
    .default(1),

  size: z.string().optional(),

  color: z.string().optional(),
});