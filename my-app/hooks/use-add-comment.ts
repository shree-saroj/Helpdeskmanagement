import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../lib/api/tickets";

export function useAddComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ticketId,
      message,
    }: {
      ticketId: string;
      message: string;
    }) => addComment(ticketId, message),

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
