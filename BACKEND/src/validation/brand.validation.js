import { z } from "zod";

export const createBrandValidation = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Brand name is required")
    .max(50, "Brand name is too long"),
});