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
  subject: z
    .string()
    .trim()
    .min(5, "Subject must be at least 5 characters")
    .max(150),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(5000),
  category: ticketCategorySchema,
  priority: ticketPrioritySchema,
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;

export const ticketStatusSchema = z.enum([
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
]);

export const ticketListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  search: z.string().trim().max(150).optional(),
  status: ticketStatusSchema.optional(),
  category: ticketCategorySchema.optional(),
  priority: ticketPrioritySchema.optional(),
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
});

export const createCommentSchema = z.object({
  message: z.string().trim().min(1, "comment cannot be empty").max(3000),
});


export const updateTicketSchema = z.object({
  status: ticketStatusSchema.optional(),
  priority: ticketPrioritySchema.optional(),
}).refine(
  (data) => data.status !== undefined || data.priority !== undefined,
  { message: "At least one field must be provided" }
);

export const assignTicketSchema = z.object({
  assignedToId: z.string().uuid("Invalid staff ID"),
});