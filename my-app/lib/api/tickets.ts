import { CreateTicketInput } from "../validations/ticket";


export type TicketFilters = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
  priority?: string;
};

export type Ticket = {
  id: string;
  ticketNumber: string;
  subject: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
  createdBy: {
    id: string;
    name: string;
    email: string;
  };
  assignedTo: {
    id: string;
    name: string;
    email: string;
  } | null;
};

export type TicketListResponse = {
  tickets: Ticket[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export async function getTickets(
  filters: TicketFilters,
): Promise<TicketListResponse> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });   
  const response = await fetch(`api/tickets?${params.toString()}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch tickets");
  }

  return response.json();
}

export async function createTicket(data: CreateTicketInput):Promise<{ticket:Ticket}> {
    const response = await fetch("/api/tickets",{
        method: "POST",
        headers: {
            "Content-Type":"application/json",
        },
        credentials:"include",
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if(!response.ok){
        throw new Error(result.message || "Failed to create ticket");
    }
    return result;
    
}