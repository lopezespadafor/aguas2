import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useReservoirs(basin?: string) {
  return useQuery({
    queryKey: [api.reservoirs.list.path, basin],
    queryFn: async () => {
      const url = basin 
        ? `${api.reservoirs.list.path}?basin=${encodeURIComponent(basin)}` 
        : api.reservoirs.list.path;
      
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch reservoirs");
      return api.reservoirs.list.responses[200].parse(await res.json());
    },
  });
}

export function useReservoir(id: number) {
  return useQuery({
    queryKey: [api.reservoirs.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.reservoirs.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch reservoir");
      return api.reservoirs.get.responses[200].parse(await res.json());
    },
  });
}
