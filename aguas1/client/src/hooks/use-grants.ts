import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

type GrantFilters = {
  region?: string;
  activityType?: string;
};

export function useGrants(filters?: GrantFilters) {
  return useQuery({
    queryKey: [api.grants.list.path, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.region) params.append("region", filters.region);
      if (filters?.activityType) params.append("activityType", filters.activityType);
      
      const url = `${api.grants.list.path}?${params.toString()}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch grants");
      return api.grants.list.responses[200].parse(await res.json());
    },
  });
}
