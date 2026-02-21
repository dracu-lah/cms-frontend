/**
 * Converts decimal hours to HH:MM format.
 * e.g., 1.5 -> "01:30"
 */
export function decimalHoursToHHMM(decimalHours: number): string {
  if (isNaN(decimalHours) || decimalHours < 0) return "00:00";
  const totalMinutes = Math.round(decimalHours * 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}`;
}

/**
 * Converts HH:MM format to decimal hours.
 * e.g., "01:30" -> 1.5
 */
export function hhmmToDecimalHours(hhmm: string): number {
  if (!hhmm) return 0;
  const [hours, minutes] = hhmm.split(":").map(Number);
  if (isNaN(hours) || isNaN(minutes)) return 0;
  return hours + minutes / 60;
}
