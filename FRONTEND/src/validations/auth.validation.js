import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email."),
  password: z.string().min(6, "Password must be at least 8 characters."),
});

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters."),

    lastName: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters."),

    email: z.string().trim().email("Please enter a valid email."),

     phone: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit phone number."),

    password: z.string().min(6, "Password must be at least 8 characters."),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });
