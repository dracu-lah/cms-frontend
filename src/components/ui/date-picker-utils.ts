import { getDaysInMonth, isValid } from "date-fns";

/**
 * regular expression to check for valid day format (01-31)
 */
export function isValidDay(value: string) {
  return /^(0[1-9]|[1-2][0-9]|3[0-1])$/.test(value);
}

/**
 * regular expression to check for valid month format (01-12)
 */
export function isValidMonth(value: string) {
  return /^(0[1-9]|1[0-2])$/.test(value);
}

/**
 * regular expression to check for valid year format (1000-9999)
 */
export function isValidYear(value: string) {
  return /^[0-9]{4}$/.test(value);
}

type GetValidNumberConfig = { max: number; min?: number; loop?: boolean };

export function getValidNumber(
  value: string,
  { max, min = 0, loop = false }: GetValidNumberConfig,
) {
  let numericValue = parseInt(value, 10);

  if (!isNaN(numericValue)) {
    if (!loop) {
      if (numericValue > max) numericValue = max;
      if (numericValue < min) numericValue = min;
    } else {
      if (numericValue > max) numericValue = min;
      if (numericValue < min) numericValue = max;
    }
    return numericValue.toString().padStart(2, "0");
  }

  return "01";
}

export function getValidDay(value: string, month: number, year: number) {
  const date = new Date(year, month - 1);
  const maxDays = getDaysInMonth(date);
  if (isValidDay(value) && parseInt(value) <= maxDays) return value;
  return getValidNumber(value, { min: 1, max: maxDays });
}

export function getValidMonth(value: string) {
  if (isValidMonth(value)) return value;
  return getValidNumber(value, { min: 1, max: 12 });
}

export function getValidYear(value: string) {
  if (isValidYear(value)) return value;
  const numericValue = parseInt(value, 10);
  if (!isNaN(numericValue)) {
    if (numericValue < 1000) return "1000";
    if (numericValue > 9999) return "9999";
    return value;
  }
  return new Date().getFullYear().toString();
}

type GetValidArrowNumberConfig = {
  min: number;
  max: number;
  step: number;
};

export function getValidArrowNumber(
  value: string,
  { min, max, step }: GetValidArrowNumberConfig,
) {
  let numericValue = parseInt(value, 10);
  if (!isNaN(numericValue)) {
    numericValue += step;
    return getValidNumber(String(numericValue), { min, max, loop: true });
  }
  return "01";
}

export function getValidArrowDay(
  value: string,
  step: number,
  month: number,
  year: number,
) {
  const date = new Date(year, month - 1);
  const maxDays = getDaysInMonth(date);
  return getValidArrowNumber(value, { min: 1, max: maxDays, step });
}

export function getValidArrowMonth(value: string, step: number) {
  return getValidArrowNumber(value, { min: 1, max: 12, step });
}

export function getValidArrowYear(value: string, step: number) {
  let numericValue = parseInt(value, 10);
  if (!isNaN(numericValue)) {
    numericValue += step;
    return numericValue.toString();
  }
  return new Date().getFullYear().toString();
}

export function setDay(date: Date, value: string) {
  const day = getValidDay(value, date.getMonth() + 1, date.getFullYear());
  date.setDate(parseInt(day, 10));
  return date;
}

export function setMonth(date: Date, value: string) {
  const month = getValidMonth(value);
  const day = date.getDate();
  date.setMonth(parseInt(month, 10) - 1);
  const daysInNewMonth = getDaysInMonth(
    new Date(date.getFullYear(), parseInt(month, 10) - 1),
  );
  if (day > daysInNewMonth) {
    date.setDate(daysInNewMonth);
  }
  return date;
}

export function setYear(date: Date, value: string) {
  const year = parseInt(value, 10);
  if (!isNaN(year)) date.setFullYear(year);
  return date;
}

export type DatePickerType = "day" | "month" | "year";

export function setDateByType(
  date: Date | undefined,
  value: string,
  type: DatePickerType,
) {
  let newDate = date ? new Date(date) : new Date();

  switch (type) {
    case "day":
      return setDay(newDate, value);
    case "month":
      return setMonth(newDate, value);
    case "year":
      return setYear(newDate, value);
    default:
      return newDate;
  }
}

export function getDateByType(date: Date | undefined, type: DatePickerType) {
  if (!date) return "";
  switch (type) {
    case "day":
      return date.getDate().toString().padStart(2, "0");
    case "month":
      return (date.getMonth() + 1).toString().padStart(2, "0");
    case "year":
      return date.getFullYear().toString();
    default:
      return "";
  }
}

export function getArrowByType(
  value: string,
  step: number,
  type: DatePickerType,
  month: number,
  year: number,
) {
  switch (type) {
    case "day":
      return getValidArrowDay(value, step, month, year);
    case "month":
      return getValidArrowMonth(value, step);
    case "year":
      return getValidArrowYear(value, step);
    default:
      return "00";
  }
}
