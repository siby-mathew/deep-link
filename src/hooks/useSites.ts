import { useMemo } from "react";

import { useAtom } from "jotai";
import { dateRange } from "../state/data";
import { useData } from "./useData";

export interface SiteSummary {
  id: number;
  name: string;
  labourCharge: number;
  advancePayments: number;
  pendingPayment: number;
  totalToReceive: number;
}

export function useSites(startDate?: Date, endDate?: Date) {
  const [[defaultStart, defaultEnd]] = useAtom(dateRange);
  const { data: db } = useData();
  return useMemo(() => {
    const start = startDate ?? defaultStart;
    const end = endDate ?? defaultEnd;

    const payscaleMap = Object.fromEntries(db.payscale.map((p) => [p.id, p]));
    const paymentMap = Object.fromEntries(db.payment.map((p) => [p.id, p]));

    const summary = db.sites.map((site) => ({
      id: site.id,
      name: site.name,
      labourCharge: 0,
      advancePayments: 0,
      pendingPayment: 0,
      totalToReceive: 0,
    }));

    Object.entries(db.data).forEach(([timestampStr, dayData]) => {
      const date = new Date(Number(timestampStr));
      if (date < start || date > end) return;

      (dayData as any).attendance.forEach((a) => {
        const site = summary.find((s) => s.id === a.site);
        if (!site) return;

        const ps = payscaleMap[a.payscale];
        const pay = paymentMap[a.payment];

        if (ps && pay) {
          site.labourCharge += ps.amount * pay.pay;
        }
      });

      (dayData as any).bills.forEach((bill) => {
        const site = summary.find((s) => s.id === bill.site);
        if (!site) return;

        if (bill.received) {
          site.advancePayments += bill.amount;
        } else {
          site.pendingPayment += bill.amount;
        }
      });
    });

    summary.forEach((site) => {
      site.totalToReceive =
        site.labourCharge + site.pendingPayment - site.advancePayments;
    });

    return summary;
  }, [
    startDate,
    defaultStart,
    endDate,
    defaultEnd,
    db.payscale,
    db.payment,
    db.sites,
    db.data,
  ]);
}
