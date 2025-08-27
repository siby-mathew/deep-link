import { useMemo } from "react";

import { useAtom } from "jotai";
import { dateRange } from "../state/data";
import { useData } from "./useData";

export type StaffPayment = {
  id: string | number;
  name: string;
  attendance: number;
  advance: number;
  amount: number;
  totalToPay: number;
};

export function useEmployees(
  startDate?: Date,
  endDate?: Date
): Array<StaffPayment> {
  const [[defaultStart, defaultEnd]] = useAtom(dateRange);
  const { data: db } = useData();

  return useMemo(() => {
    const start = startDate ?? defaultStart;
    const end = endDate ?? defaultEnd;

    const payscaleMap = Object.fromEntries(db.payscale.map((p) => [p.id, p]));
    const paymentMap = Object.fromEntries(db.payment.map((p) => [p.id, p]));

    const summary = db.staff.map((staff) => ({
      id: staff.id,
      name: staff.name,
      attendance: 0,
      advance: 0,
      amount: 0,
      totalToPay: 0,
    }));

    Object.entries(db.data).forEach(([timestampStr, dayData]) => {
      const date = new Date(Number(timestampStr));

      if (date < start || date > end) return;

      (dayData as any).attendance.forEach((a) => {
        const emp = summary.find((s) => s.id === a.employee);
        if (!emp) return;

        const ps = payscaleMap[a.payscale];
        const pay = paymentMap[a.payment];

        if (ps && pay) {
          emp.attendance += pay.pay;

          emp.advance += a.advance;

          emp.amount += ps.amount * pay.pay;
          emp.totalToPay = emp.amount - emp.advance;
        }
      });
    });

    return summary;
  }, [
    startDate,
    defaultStart,
    endDate,
    defaultEnd,
    db.payscale,
    db.payment,
    db.staff,
    db.data,
  ]);
}
