import { z } from "zod";

export const createAddressValidation = z.object({
  fullName: z.string().trim().min(2),

  phone: z.string().trim().min(10).max(15),

  alternatePhone: z.string().optional(),

  addressLine1: z.string().trim().min(5),

  addressLine2: z.string().optional(),

  landmark: z.string().optional(),

  city: z.string().trim().min(2),

  state: z.string().trim().min(2),

  country: z.string().default("India"),

  postalCode: z.string().trim().min(6).max(10),

  addressType: z
    .enum(["HOME", "WORK", "OTHER"])
    .optional(),

  isDefault: z.boolean().optional(),
});