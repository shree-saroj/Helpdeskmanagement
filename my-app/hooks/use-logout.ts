"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { logoutUser } from "../lib/api/auth";
import { useRouter } from "next/navigation";

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: logoutUser,

    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
      router.replace("/login");
      router.refresh();
    },
  });
}
