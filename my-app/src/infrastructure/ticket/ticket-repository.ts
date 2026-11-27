import { prisma } from "../../../lib/prisma";
import { CreateTicketInput } from "../../../lib/validations/ticket";

export async function createTicket(
  data: CreateTicketInput,
  userId: string
) {
  return prisma.ticket.create({
    data: {
      ticketNumber: `HD-${Date.now()}`,
      subject: data.subject,
      description: data.description,
      category: data.category,
      priority: data.priority,
      createdById: userId,
      status: "OPEN",
    },
  });
}
