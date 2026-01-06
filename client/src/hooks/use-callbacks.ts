import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useCallbackList() {
  return useQuery({
    queryKey: [api.callbacks.list.path],
    queryFn: async () => {
      const res = await fetch(api.callbacks.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch callbacks");
      return api.callbacks.list.responses[200].parse(await res.json());
    },
    refetchInterval: 2000, // Poll every 2 seconds as requested
  });
}
