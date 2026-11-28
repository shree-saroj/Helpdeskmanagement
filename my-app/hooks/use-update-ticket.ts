import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTicket } from "../lib/api/tickets";

export function useUpdateTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ticketId,
      data,
    }: {
      ticketId: string;
      data: { status?: string; priority?: string };
    }) => updateTicket(ticketId, data),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tickets", "detail", variables.ticketId],
      });

      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
}
