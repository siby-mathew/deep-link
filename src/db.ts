export interface Payment {
  id: number;
  pay: number;
}

export interface Payscale {
  id: number;
  label: string;
  amount: number;
}

export interface Staff {
  id: number;
  name: string;
  payscale: number;
}

export interface Site {
  id: number;
  name: string;
}

export interface Attendance {
  employee: number;
  site: number;
  payscale: number;
  payment: number;
  advance: number;
}

export interface Bill {
  id: number;
  label: string;
  site: number;
  amount: number;
  received: boolean;
}

export interface DayData {
  attendance: Attendance[];
  bills: Bill[];
}

export interface DBType {
  payment: Payment[];
  payscale: Payscale[];
  staff: Staff[];
  sites: Site[];
  data: {
    [date: string]: DayData;
  };
}

export const DB = {
  payment: [
    {
      id: 1,
      pay: 1,
    },
    {
      id: 2,
      pay: 0.5,
    },
  ],
  payscale: [
    {
      id: 1,
      label: "main",
      amount: 1500,
    },
    {
      id: 2,
      label: "assist",
      amount: 900,
    },
  ],
  staff: [
    {
      id: 1,
      name: "Bilju",
      payscale: 1,
    },
    {
      id: 2,
      name: "Syamlal",
      payscale: 1,
    },
    {
      id: 3,
      name: "Jose",
      payscale: 1,
    },
    {
      id: 4,
      name: "Bibins",
      payscale: 1,
    },
    {
      id: 5,
      name: "Chottu",
      payscale: 1,
    },
  ],
  sites: [
    {
      id: 1,
      name: "Nirmala",
    },
    {
      id: 2,
      name: "Church Ayavana",
    },
    {
      id: 3,
      name: "Hospital Vazhakulam",
    },
  ],
  data: {},
};
