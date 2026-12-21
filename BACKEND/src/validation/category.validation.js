import { z } from "zod";

export const createCategoryValidation = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name is required")
    .max(50, "Category name is too long"),
});