import { useAtom } from "jotai";
import { useMemo } from "react";
import { dateRange } from "../state/data";

import { useData } from "./useData";

// Types
type DayKey =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

interface AttendanceRecord {
  id: number;
  name: string;
  attendance: Record<DayKey, number | null>; // pay value (1, 0.5, etc.), null if absent
  amount: number; // total amount to pay for this employee
}

interface UseAttendanceOptions {
  siteId?: number;
  start?: number;
  end?: number;
}

export function useAttendance(
  options: UseAttendanceOptions = {}
): AttendanceRecord[] {
  const { siteId, start, end } = options;
  const [[defaultStart, defaultEnd]] = useAtom(dateRange);
  const { data: DB } = useData();
  return useMemo(() => {
    const rangeStart = start ?? defaultStart;
    const rangeEnd = end ?? defaultEnd;

    const employees: AttendanceRecord[] = DB.staff.map((s) => ({
      id: s.id,
      name: s.name,
      attendance: {
        sunday: null,
        monday: null,
        tuesday: null,
        wednesday: null,
        thursday: null,
        friday: null,
        saturday: null,
      } as Record<DayKey, number | null>,
      amount: 0,
    }));

    const getDayKey = (ts: number): DayKey => {
      const d = new Date(ts);
      return [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
      ][d.getDay()] as DayKey;
    };

    const paymentMap: Record<number, number> = Object.fromEntries(
      DB.payment.map((p) => [p.id, p.pay])
    );

    for (const [tsStr, dayData] of Object.entries(DB.data)) {
      const ts: any = Number(tsStr);
      if (ts < rangeStart || ts > rangeEnd) continue;

      const dayKey = getDayKey(ts);

      (dayData as any).attendance.forEach((record) => {
        if (siteId && record.site !== siteId) return;
        const employee = employees.find((e) => e.id === record.employee);
        if (!employee) return;

        const pay = paymentMap[record.payment] ?? 0;
        employee.attendance[dayKey] = pay;
        const payscale =
          DB.payscale.find((ps) => ps.id === record.payscale)?.amount ?? 0;
        employee.amount += payscale * pay;
      });
    }

    return employees;
  }, [
    start,
    defaultStart,
    end,
    defaultEnd,
    DB.staff,
    DB.payment,
    DB.data,
    DB.payscale,
    siteId,
  ]);
}
