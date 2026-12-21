import { z } from "zod";

// ======================================
// Subscribe
// ======================================

export const subscribeValidation = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
});

// ======================================
// Unsubscribe
// ======================================

export const unsubscribeValidation = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
});