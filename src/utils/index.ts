export const getDefaultDateRange = (): [Date, Date] => {
  const today = new Date();
  const day = today.getDay();
  const diffToSunday = today.getDate() - day;
  const lastSunday = new Date(today);
  lastSunday.setDate(diffToSunday);
  const nextSaturday = new Date(lastSunday);
  nextSaturday.setDate(lastSunday.getDate() + 6);
  return [new Date(getMidnightTimestamp(lastSunday)), nextSaturday];
};

/**
 * Normalize a timestamp to midnight (00:00:00) of that day
 * @param {number | Date} input - timestamp (ms) or Date object
 * @returns {number} timestamp at midnight
 */
export const getMidnightTimestamp = (input: string | number | Date) => {
  const date = input instanceof Date ? new Date(input) : new Date(input);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

export const formatDate = (dateInput: number | string | Date) => {
  const date = new Date(dateInput);
  const now = new Date();

  const options = {
    weekday: "short",
    day: "2-digit",
    month: "short",
  };

  if (date.getFullYear() !== now.getFullYear()) {
    (options as any).year = "numeric";
  }

  return new Intl.DateTimeFormat("en-US", options as any).format(date);
};

export const formatAmount = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};
