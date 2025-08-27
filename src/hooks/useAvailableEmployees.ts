import { useMemo } from "react";

import { getMidnightTimestamp } from "@utils/index";
import { useData } from "./useData";

interface EmployeeAvailability {
  id: number;
  name: string;
  isAvailable: boolean;
  siteId: number | null;
}

export function useAvailableEmployees(
  _date: number | string | Date
): EmployeeAvailability[] {
  const { data: DB } = useData();
  return useMemo(() => {
    const employees = DB.staff.map((s) => ({
      id: s.id,
      name: s.name,
      isAvailable: true,
      siteId: null as number | null,
    }));

    const date = getMidnightTimestamp(new Date(_date));

    const dayData = DB.data[date];
    if (!dayData) return employees;

    dayData.attendance.forEach((record) => {
      const emp = employees.find((e) => e.id === record.employee);
      if (!emp) return;

      emp.isAvailable = false;
      emp.siteId = record.site;
    });

    return employees;
  }, [DB.data, DB.staff, _date]);
}
