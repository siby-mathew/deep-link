import { useSites } from "./useSites";

export const useSiteById = (id: number) => {
  const sites = useSites();
  return sites.find((site) => site.id === id);
};
