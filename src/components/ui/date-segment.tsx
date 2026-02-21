import * as React from "react";
import { DatePickerInput } from "./date-picker-input";
import { cn } from "@/lib/utils";

interface DateSegmentProps {
  date?: Date;
  setDate?: (date: Date | undefined) => void;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  className?: string;
  disabled?: boolean;
}

export function DateSegment({
  date: propDate,
  setDate: propSetDate,
  value,
  onChange,
  className,
  disabled,
}: DateSegmentProps) {
  const dayRef = React.useRef<HTMLInputElement>(null);
  const monthRef = React.useRef<HTMLInputElement>(null);
  const yearRef = React.useRef<HTMLInputElement>(null);

  // Normalize props
  const date = propDate || value;
  const setDate = propSetDate || onChange;

  // Local state for inputs
  const [segments, setSegments] = React.useState({
    day: "",
    month: "",
    year: "",
  });

  // Helper to format date parts
  const formatParts = (d: Date) => ({
    day: d.getDate().toString().padStart(2, "0"),
    month: (d.getMonth() + 1).toString().padStart(2, "0"),
    year: d.getFullYear().toString(),
  });

  // Sync from prop to state
  React.useEffect(() => {
    if (date) {
      const parts = formatParts(date);
      // Only update if mismatch to prevent cursor jumps or unnecessary updates
      // But checking mismatch with 'segments' is enough?
      // If segments are "invalid" (Feb 31) and date is undefined, we don't want to clear.
      // But here 'date' IS defined. So we MUST sync to it.
      if (
        parts.day !== segments.day ||
        parts.month !== segments.month ||
        parts.year !== segments.year
      ) {
        setSegments(parts);
      }
    } else {
      // Date is undefined.
      // If we cleared it internally, segments might be invalid.
      // If we cleared it externally, segments might be valid.
      // We assume if date became undefined, and we have valid segments, it was external clear.
      // But checking "valid segments" is hard without context.
      // Simplest: If date is undefined, do we clear inputs?
      // If user typed "31" (invalid), date is undefined. We KEEP "31".
      // We can't distinguish "External Clear" from "Internal Invalid" easily without a ref.
    }
  }, [date]); // We omit segments from dep array to avoid loops, though logic handles it.

  // Debounce logic for calling setDate
  React.useEffect(() => {
    const timer = setTimeout(() => {
      const { day, month, year } = segments;

      // If all empty, clear date
      if (!day && !month && !year) {
        if (date) setDate?.(undefined);
        return;
      }

      const d = parseInt(day, 10);
      const m = parseInt(month, 10);
      const y = parseInt(year, 10);

      // Validate
      if (!isNaN(d) && !isNaN(m) && !isNaN(y)) {
        if (m >= 1 && m <= 12 && d >= 1) {
          // Check days in month
          // We construct date.
          // Note: month is 0-indexed in Date
          const testDate = new Date(y, m - 1, d);
          if (
            testDate.getFullYear() === y &&
            testDate.getMonth() === m - 1 &&
            testDate.getDate() === d
          ) {
            // Valid!
            // Check if different from current date prop
            if (!date || testDate.getTime() !== date.getTime()) {
              setDate?.(testDate);
            }
            return;
          }
        }
      }

      // If we are here, segments are invalid (or incomplete).
      // If date is currently set, should we clear it?
      // Yes, form should reflect invalid state (undefined/null).
      if (date) {
        setDate?.(undefined);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [segments, date, setDate]);

  const handleArrow = (
    part: "day" | "month" | "year",
    direction: "up" | "down",
  ) => {
    // Simple increment/decrement logic
    // We try to operate on the date object if valid, else pure strings?
    // If valid, use date logic (handles wrapping).
    // If invalid, try to parse part and increment?

    let baseDate = date;
    if (!baseDate) {
      // Try to construct from segments
      const { day, month, year } = segments;
      const d = parseInt(day) || 1;
      const m = parseInt(month) || 1;
      const y = parseInt(year) || new Date().getFullYear();
      // We don't care if valid, just a base
      baseDate = new Date(y, m - 1, d);
    }

    const newDate = new Date(baseDate);
    const step = direction === "up" ? 1 : -1;

    if (part === "day") newDate.setDate(newDate.getDate() + step);
    if (part === "month") newDate.setMonth(newDate.getMonth() + step);
    if (part === "year") newDate.setFullYear(newDate.getFullYear() + step);

    // Update segments immediately
    setSegments(formatParts(newDate));
    // setDate will happen via debounce effect if valid
  };

  const handleChange = (part: "day" | "month" | "year", val: string) => {
    setSegments((prev) => ({ ...prev, [part]: val }));
  };

  return (
    <div
      className={cn(
        "flex h-9 w-full min-w-0 items-center rounded-l-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none md:text-sm dark:bg-input/30",
        "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <DatePickerInput
        type="day"
        value={segments.day}
        onChange={(v) => handleChange("day", v)}
        ref={dayRef}
        onRightFocus={() => monthRef.current?.focus()}
        onArrow={(dir) => handleArrow("day", dir)}
        disabled={disabled}
        placeholder="DD"
        className="border-none shadow-none focus-visible:ring-0 p-0 h-auto bg-transparent w-[2ch] text-center outline-none"
      />
      <span className="text-muted-foreground mx-1">-</span>
      <DatePickerInput
        type="month"
        value={segments.month}
        onChange={(v) => handleChange("month", v)}
        ref={monthRef}
        onLeftFocus={() => dayRef.current?.focus()}
        onRightFocus={() => yearRef.current?.focus()}
        onArrow={(dir) => handleArrow("month", dir)}
        disabled={disabled}
        placeholder="MM"
        className="border-none shadow-none focus-visible:ring-0 p-0 h-auto bg-transparent w-[2ch] text-center outline-none"
      />
      <span className="text-muted-foreground mx-1">-</span>
      <DatePickerInput
        type="year"
        value={segments.year}
        onChange={(v) => handleChange("year", v)}
        ref={yearRef}
        onLeftFocus={() => monthRef.current?.focus()}
        onArrow={(dir) => handleArrow("year", dir)}
        disabled={disabled}
        placeholder="YYYY"
        className="border-none shadow-none focus-visible:ring-0 p-0 h-auto bg-transparent w-[4ch] text-center outline-none"
      />
    </div>
  );
}
