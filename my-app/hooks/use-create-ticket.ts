
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateTicketInput } from "../lib/validations/ticket";

import { ticketKeys } from "./use-ticket";
import { createTicket } from "../lib/api/tickets";


export function useCreateTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTicketInput) => createTicket(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ticketKeys.all,
      });
    },
  });
}
