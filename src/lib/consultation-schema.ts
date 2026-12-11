import { z } from "zod";

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a mobile number, including country code."),
  country: z.string().min(2, "Please choose your country."),
  state: z.string().trim().max(100),
  city: z.string().trim().max(100),
  message: z
    .string()
    .trim()
    .min(2, "Please enter a message.")
    .max(2000, "Please keep the message under 2,000 characters."),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
