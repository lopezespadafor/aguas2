import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useRivers() {
  return useQuery({
    queryKey: [api.rivers.list.path],
    queryFn: async () => {
      const res = await fetch(api.rivers.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch rivers");
      return api.rivers.list.responses[200].parse(await res.json());
    },
  });
}

export function useRiver(id: number) {
  return useQuery({
    queryKey: [api.rivers.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.rivers.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch river");
      return api.rivers.get.responses[200].parse(await res.json());
    },
  });
}
