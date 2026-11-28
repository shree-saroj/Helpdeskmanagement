import { useMutation, useQueryClient } from "@tanstack/react-query";
import { assignTicket } from "../lib/api/tickets";
import { ticketKeys } from "./use-ticket";

export function useAssignTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ticketId,
      assignedToId,
    }: {
      ticketId: string;
      assignedToId: string;
    }) => assignTicket(ticketId, assignedToId),


    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ticketKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: ["tickets","detail",variables.ticketId],
      });
    },
  });
}
