import * as z from "zod";

export const checkoutSchema = z.object({
  nameOnCard: z.string().min(3, { message: "Name exactly as it appears on card is required." }),
  // Basic strict regex for a 16-digit card (ignoring spaces for this demo validation)
  cardNumber: z.string().regex(/^\d{16}$/, { message: "Please enter a valid 16-digit card number." }),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: "Use MM/YY format." }),
  cvv: z.string().regex(/^\d{3,4}$/, { message: "Invalid CVV." }),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;