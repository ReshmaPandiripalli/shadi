import * as z from "zod";

export const hostListingSchema = z.object({
  coupleNames: z.string().min(3, { message: "Please enter the couple's names." }),
  city: z.string().min(2, { message: "City or region is required." }),
  guestLimit: z.coerce.number().min(1, { message: "Must allow at least 1 guest." }).max(50, { message: "Max platform limit is 50." }),
  
  // The host must select which specific events they are opening up
  events: z.array(z.string()).min(1, { message: "Please select at least one event to host." }),
  
  // Granular privacy and consent controls
  rules: z.object({
    noPhotos: z.boolean().default(false),
    noAlcohol: z.boolean().default(false),
    womenOnlyRituals: z.boolean().default(false),
  }),
  
  // The escrow / pricing layer
  contributionAmount: z.coerce.number().min(50, { message: "Minimum contribution is $50 to ensure quality." }),
});

export type HostListingValues = z.infer<typeof hostListingSchema>;