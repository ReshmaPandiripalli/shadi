import * as z from "zod";

// 1. Guest KYC Schema: Ensuring we get valid travel & identity data
export const guestKycSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  nationality: z.string().min(2, { message: "Please select your nationality." }),
  passportNumber: z.string().min(6, { message: "A valid passport number is required for escrow." }),
  // The crucial cultural consent checkbox
  agreedToConduct: z.boolean().refine((val) => val === true, {
    message: "You must agree to the cultural code of conduct to proceed.",
  }),
});

// Infer the strict TypeScript type directly from the Zod schema
export type GuestKycFormValues = z.infer<typeof guestKycSchema>;

// 2. Host KYC Schema: Ensuring family safety and venue details
export const hostKycSchema = z.object({
  coupleNames: z.string().min(3, { message: "Please enter the names of the couple." }),
  weddingCity: z.string().min(2, { message: "City is required." }),
  maxGuests: z.coerce.number().min(1).max(50, { message: "Platform limit is 50 foreign guests per event." }),
  governmentId: z.any() // In a real app, this would be customized for File/Blob validation
    .refine((files) => files?.length === 1, "A valid Aadhar or Passport upload is required."),
});

export type HostKycFormValues = z.infer<typeof hostKycSchema>;