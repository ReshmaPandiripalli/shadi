import * as z from "zod";

// 1. Host Authentication requires a valid Indian phone format for OTP trust
export const hostAuthSchema = z.object({
  phoneNumber: z.string()
    .min(10, { message: "Phone number must be at least 10 digits." })
    .max(15, { message: "Phone number is too long." })
    .regex(/^\+?[0-9]+$/, { message: "Please enter a valid phone number." }),
});

export type HostAuthValues = z.infer<typeof hostAuthSchema>;

// Note: Guest auth (Google/Apple) is handled via OAuth providers, 
// so it doesn't require a strict Zod schema for the initial click, 
// but we will type the state strictly in the UI.