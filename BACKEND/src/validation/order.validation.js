import { z } from "zod";

export const createOrderValidation = z.object({
  addressId: z.string(),

  paymentMethod: z.enum(["COD", "CARD", "UPI"]),

  couponCode: z.string().optional(),

  useWallet: z.boolean().optional(),
});

export const updateOrderStatusValidation = z.object({
  orderStatus: z.enum([
    "CONFIRMED",
    "PACKED",
    "SHIPPED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
  ]),
});

export const processRefundValidation = z.object({});

export const returnOrderValidation = z.object({
  reason: z.string().trim().min(5, "Reason is required"),
});

export const replacementOrderValidation = z.object({
  orderItemId: z.string().trim().min(1, "Order item is required"),

  reason: z.string().trim().min(5, "Reason is required"),

  replacementSize: z.string().trim().optional(),
});

export const updateReturnRequestValidation = z.object({
  action: z.enum([
    // ======================================
    // Return
    // ======================================
    "APPROVE_RETURN",
    "COMPLETE_RETURN",
    "REJECT_RETURN",

    // ======================================
    // Replacement
    // ======================================
    "APPROVE_REPLACEMENT",
    "SHIP_REPLACEMENT",
    "DELIVER_REPLACEMENT",
    "REJECT_REPLACEMENT",
  ]),
});
