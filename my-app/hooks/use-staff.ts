import { useQuery } from "@tanstack/react-query";
import { getStaff } from "../lib/api/tickets";

export const staffKeys = {
  all: ["staff"] as const,
};

export function useStaff() {
  return useQuery({ queryKey: staffKeys.all, queryFn: getStaff });
}
