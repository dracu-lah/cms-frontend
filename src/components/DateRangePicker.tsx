import * as React from "react";
import { isValid, parse, getDaysInMonth } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { globalDateDisplayFormat } from "@/utils/constants";
import { DateSegment } from "@/components/ui/date-segment";

const parseDate = (value: unknown): Date | undefined => {
  if (!value) return undefined;
  if (value instanceof Date) return value;

  if (typeof value === "string") {
    // Try parsing with global format first (e.g. dd-MM-yyyy)
    const parsed = parse(value, globalDateDisplayFormat, new Date());
    if (isValid(parsed)) return parsed;

    // Fallback to standard Date parsing (e.g. ISO strings)
    const standardDate = new Date(value);
    if (isValid(standardDate)) return standardDate;
  }

  return undefined;
};

interface DatePickerProps {
  className?: string;
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  disabled?: boolean;
}

interface DateRangePickerProps {
  className?: string;
  fromDate: Date | undefined;
  toDate: Date | undefined;
  onFromDateChange: (date: Date | undefined) => void;
  onToDateChange: (date: Date | undefined) => void;
  disabled?: boolean;
}

// Reusable DatePicker for a single date
export function SingleDatePicker({
  className,
  date,
  onSelect,
  disabled,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <DateSegment date={date} setDate={onSelect} disabled={disabled} />
      <SingleDatePickerPopover
        date={date}
        onSelect={onSelect}
        open={open}
        setOpen={setOpen}
        disabled={disabled}
      />
    </div>
  );
}

function SingleDatePickerPopover({
  date,
  onSelect,
  open,
  setOpen,
  disabled,
}: {
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled?: boolean;
}) {
  const [month, setMonth] = React.useState<Date>(date || new Date());
  const [lastDate, setLastDate] = React.useState(date);

  if (date !== lastDate) {
    setLastDate(date);
    if (date) {
      setMonth(date);
    }
  }

  const handleMonthChange = (newMonth: Date) => {
    setMonth(newMonth);

    if (!date) return;

    const current = date; // date is guaranteed defined here
    const targetMonth = newMonth.getMonth();
    const targetYear = newMonth.getFullYear();

    const daysInTargetMonth = getDaysInMonth(new Date(targetYear, targetMonth));
    let day = current.getDate();
    if (day > daysInTargetMonth) day = daysInTargetMonth;

    const newDate = new Date(targetYear, targetMonth, day);
    onSelect(newDate);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" disabled={disabled}>
          <CalendarIcon className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar
          mode="single"
          selected={parseDate(date)}
          className="rounded-md border shadow-sm"
          captionLayout="dropdown"
          onSelect={(d) => {
            onSelect(d);
            setOpen(false);
          }}
          month={month}
          onMonthChange={handleMonthChange}
          numberOfMonths={1}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

// Reusable DateRangePicker for a date range
export function DateRangePicker({
  className,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  disabled,
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);

  const handleRangeSelect = (range: DateRange | undefined) => {
    onFromDateChange(range?.from);
    onToDateChange(range?.to);
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <DateSegment
        date={fromDate}
        setDate={onFromDateChange}
        disabled={disabled}
        className="w-auto"
      />
      <span className="text-muted-foreground">-</span>
      <DateSegment
        date={toDate}
        setDate={onToDateChange}
        disabled={disabled}
        className="w-auto"
      />
      <DateRangePickerPopover
        date={{ from: fromDate, to: toDate }}
        onSelect={handleRangeSelect}
        open={open}
        setOpen={setOpen}
        disabled={disabled}
      />
    </div>
  );
}

function DateRangePickerPopover({
  date,
  onSelect,
  open,
  setOpen,
  disabled,
}: {
  date: DateRange | undefined;
  onSelect: (date: DateRange | undefined) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled?: boolean;
}) {
  const [month, setMonth] = React.useState<Date>(date?.from || new Date());
  const [lastFrom, setLastFrom] = React.useState(date?.from);

  // Sync month if fromDate changes externally
  if (date?.from !== lastFrom) {
    setLastFrom(date?.from);
    if (date?.from) {
      setMonth(date.from);
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" disabled={disabled}>
          <CalendarIcon className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar
          mode="range"
          defaultMonth={date?.from}
          selected={date}
          onSelect={onSelect}
          numberOfMonths={2}
          month={month}
          onMonthChange={setMonth}
          className="rounded-md border shadow-sm"
          captionLayout="dropdown"
        />
      </PopoverContent>
    </Popover>
  );
}
