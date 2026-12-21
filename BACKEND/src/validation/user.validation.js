import { z } from "zod";

export const updateProfileValidation = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters.")
    .max(30, "First name cannot exceed 30 characters."),

  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters.")
    .max(30, "Last name cannot exceed 30 characters."),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number.")
    .optional()
    .or(z.literal("")),
});