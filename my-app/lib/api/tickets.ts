import { CreateTicketInput } from "../validations/ticket";

export type TicketFilters = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
  priority?: string;
  fromDate?: string;
  toDate?: string;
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

export type SupportStaff = {
  id: string;
  name: string;
  email: string;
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
  const response = await fetch(`/api/tickets?${params.toString()}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch tickets");
  }

  return response.json();
}

export async function createTicket(
  data: CreateTicketInput,
): Promise<{ ticket: Ticket }> {
  const response = await fetch("/api/tickets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create ticket");
  }
  return result;
}

export async function getStaff(): Promise<{ staff: SupportStaff[] }> {
  const response = await fetch("/api/staff", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch support staff");
  }

  return response.json();
}

export async function assignTicket(ticketId: string, assignedToId: string) {
  const response = await fetch(`/api/tickets/${ticketId}/assign`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ assignedToId }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to assign ticket");
  }

  return result;
}

export async function getTicket(id: string) {
  const response = await fetch(`/api/tickets/${id}`, {
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch ticket");
  }
  return result;
}

export async function addComment(ticketId: string, message: string) {
  const response = await fetch(`/api/tickets/${ticketId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ message }),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "failed to add comment");
  }
  return result;
}

export async function updateTicket(
  ticketId: string,
  data: { status?: string; priority?: string },
) {
  const response = await fetch(`/api/tickets/${ticketId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update ticket");
  }

  return result;
}

export async function getDashboardStats() {
  const response = await fetch("/api/dashboard/stats", {
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch dashboard statistics");
  }

  return result;
}
