import { createTicketSchema } from "../../../lib/validations/ticket";
import { createTicket as saveTicket } from "@/infrastructure/ticket/ticket-repository";
export async function createdTicketUseCase(input: unknown, userId:string) {
    const data = createTicketSchema.parse(input);

    return saveTicket(data,userId);
    
}