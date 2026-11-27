
import { z } from "zod";

export const ticketCategorySchema = z.enum([
  "SOFTWARE",
  "HARDWARE",
  "BILLING",
  "TECHNICAL_SUPPORT",
  "OTHERS",
]);

export const ticketPrioritySchema = z.enum([
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
]);

export const createTicketSchema = z.object({
  subject: z.string().trim().min(5, "Subject must be at least 5 characters").max(150),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(5000),
  category: ticketCategorySchema,
  priority: ticketPrioritySchema,
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
