import { useRouter } from "next/router";

export const useSiteId = () => {
  const router = useRouter();
  const { id } = router.query;
  return id && typeof id === "string" ? parseFloat(id) : 0;
};
