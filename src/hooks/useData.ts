import { useAtom } from "jotai";
import { dataState } from "../state/data";
import { getMidnightTimestamp } from "@utils/index";
import { useSiteId } from "./useSiteId";

export const useData = () => {
  const [db, set] = useAtom(dataState);
  const site = useSiteId();

  const addAttendence = (date: string, ids: number[]) => {
    const d = getMidnightTimestamp(date);

    const data =
      db.data && db.data[d]
        ? { ...db.data[d] }
        : {
            attendance: [],
            bills: [],
          };

    const att: any = [];

    ids.forEach((id) => {
      const employee = db.staff.find((e) => e.id === id);
      if (!employee) return;
      const payscale =
        db.payscale.find((ps) => ps.id === employee.payscale)?.id ?? 1;
      const pay = db.payment.find((pay) => pay.pay === 1)?.id ?? 1;
      att.push({
        employee: id,
        site: site,
        payscale: payscale,
        payment: pay,
        advance: 0,
      });
    });

    data.attendance = att;
    set((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        [d]: {
          ...data,
        },
      },
    }));
  };
  return {
    addAttendence,
    data: db,
    set,
  };
};
