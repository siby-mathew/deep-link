import { useMemo } from "react";

import { useEmployees } from "./useEmployees";
import { useSites } from "./useSites";
import { useAtom } from "jotai";
import { dateRange } from "../state/data";

export interface Summary {
  toReceive: {
    amount: number;
    sites: number;
  };
  toPay: {
    amount: number;
    employees: number;
  };
}

export function useSummary(): Summary {
  const [[startDate, endDate]] = useAtom(dateRange);
  const employees = useEmployees(startDate, endDate);
  const sites = useSites(startDate, endDate);

  return useMemo(() => {
    const toReceiveAmount = sites.reduce((sum, s) => sum + s.totalToReceive, 0);
    const sitesWithPending = sites.filter((s) => s.totalToReceive > 0).length;

    const toPayAmount = employees.reduce((sum, e) => sum + e.totalToPay, 0);
    const employeesWithAdvance = employees.filter(
      (e) => e.totalToPay > 0
    ).length;

    return {
      toReceive: {
        amount: toReceiveAmount,
        sites: sitesWithPending,
      },
      toPay: {
        amount: toPayAmount,
        employees: employeesWithAdvance,
      },
    };
  }, [employees, sites]);
}
