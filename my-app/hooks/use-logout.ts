import { useMutation, useQueryClient } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { logoutUser } from "../lib/api/auth";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,

    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
      redirect("/login");
    },
  });
}
