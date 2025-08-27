import { useAtom } from "jotai";
import { settings } from "../state/data";

export const useSettings = () => {
  const [config, set] = useAtom(settings);
  return {
    ...config,
    set,
  };
};
