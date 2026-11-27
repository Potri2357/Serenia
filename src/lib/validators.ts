import { z } from "zod";

export const bookingRequestSchema = z.object({
  serviceId: z.string().min(1, "Please select a session."),
  mode: z.enum(["in_person", "distance"]),
  startUtc: z.string().datetime({ message: "Please choose a valid time slot." }),
  visitorTimezone: z.string().min(1, "Time zone is required."),
  clientName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  clientEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  clientPhone: z
    .string()
    .trim()
    .min(7, "Please enter a valid WhatsApp or phone number.")
    .max(24, "Phone number is too long."),
  reason: z
    .string()
    .trim()
    .max(500, "Please keep your note under 500 characters.")
    .optional()
    .default(""),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you understand Reiki is a complementary wellness practice.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot field
});

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(24).optional().default(""),
  subject: z.string().trim().min(2, "Please choose or enter a topic.").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters).")
    .max(2000),
  website: z.string().max(0).optional(), // Honeypot
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const adminDecisionSchema = z.object({
  id: z.string().min(1),
  action: z.enum(["confirm", "decline"]),
  note: z.string().trim().max(400).optional().default(""),
});
