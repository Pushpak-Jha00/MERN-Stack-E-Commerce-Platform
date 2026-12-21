import { z } from "zod";

export const checkoutSummaryValidation = z.object({
  addressId: z.string(),

  couponCode: z.string().optional(),

  paymentMethod: z.enum(["COD", "CARD", "UPI"]),

  useWallet: z.boolean().optional(),
});
