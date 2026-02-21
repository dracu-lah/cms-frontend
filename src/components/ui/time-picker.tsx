import * as React from "react";
import { Clock } from "lucide-react";
import { TimePickerInput } from "./time-picker-input";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  date?: Date;
  setDate?: (date: Date | undefined) => void;
  value?: string | Date;
  onChange?: (date: string | Date | undefined) => void;
  format?: "12h" | "24h";
  className?: string;
  withSeconds?: boolean;
  hideMinutes?: boolean;
}

export function TimePicker({
  date: propDate,
  setDate: propSetDate,
  value,
  onChange,
  format = "24h",
  className,
  withSeconds = false,
  hideMinutes = false,
}: TimePickerProps) {
  const minuteRef = React.useRef<HTMLInputElement>(null);
  const hourRef = React.useRef<HTMLInputElement>(null);
  const secondRef = React.useRef<HTMLInputElement>(null);

  const parseTime = (val: string | Date | undefined): Date | undefined => {
    if (!val) return undefined;
    if (val instanceof Date) return val;
    if (typeof val === "string") {
      const d = new Date();
      d.setMilliseconds(0);
      d.setSeconds(0); // Default seconds to 0 if not provided
      d.setMinutes(0); // Default minutes to 0 if not provided

      const parts = val.split(":").map(Number);
      if (parts.length > 0 && !isNaN(parts[0])) d.setHours(parts[0]);
      else d.setHours(0);

      if (parts.length > 1 && !isNaN(parts[1])) d.setMinutes(parts[1]);

      if (parts.length > 2 && !isNaN(parts[2])) d.setSeconds(parts[2]);

      return d;
    }
    return undefined;
  };

  const [internalDate, setInternalDate] = React.useState<Date | undefined>(
    propDate || parseTime(value),
  );

  React.useEffect(() => {
    if (propDate) {
      setInternalDate(propDate);
    } else if (value) {
      setInternalDate(parseTime(value));
    }
  }, [propDate, value]);

  const handleDateChange = (newDate: Date | undefined) => {
    if (hideMinutes && newDate) {
      newDate.setMinutes(0);
    }
    setInternalDate(newDate);
    if (propSetDate) {
      propSetDate(newDate);
    }
    if (onChange && newDate) {
      if (typeof value === "string" || (!value && !propDate && !propSetDate)) {
        // Return string if value was string or if independent usage
        const h = newDate.getHours().toString().padStart(2, "0");
        const m = newDate.getMinutes().toString().padStart(2, "0");
        const s = newDate.getSeconds().toString().padStart(2, "0");
        onChange(withSeconds ? `${h}:${m}:${s}` : `${h}:${m}`);
      } else {
        onChange(newDate);
      }
    } else if (onChange && !newDate) {
      onChange(undefined);
    }
  };

  return (
    <div className={cn("flex items-end gap-2", className)}>
      <div className="grid gap-1 text-center">
        {/* <Label htmlFor="hours" className="text-xs"> */}
        {/*   Hours */}
        {/* </Label> */}
        <TimePickerInput
          picker={format === "12h" ? "12hours" : "hours"}
          date={internalDate}
          setDate={handleDateChange}
          ref={hourRef}
          onRightFocus={() =>
            !hideMinutes ? minuteRef.current?.focus() : undefined
          }
        />
      </div>
      {!hideMinutes && (
        <div className="grid gap-1 text-center">
          {/* <Label htmlFor="minutes" className="text-xs"> */}
          {/*   Minutes */}
          {/* </Label> */}
          <TimePickerInput
            picker="minutes"
            date={internalDate}
            setDate={handleDateChange}
            ref={minuteRef}
            onLeftFocus={() => hourRef.current?.focus()}
            onRightFocus={() =>
              withSeconds ? secondRef.current?.focus() : undefined
            }
          />
        </div>
      )}
      {withSeconds && (
        <div className="grid gap-1 text-center">
          {/* <Label htmlFor="seconds" className="text-xs"> */}
          {/*   Seconds */}
          {/* </Label> */}
          <TimePickerInput
            picker="seconds"
            date={internalDate}
            setDate={handleDateChange}
            ref={secondRef}
            onLeftFocus={() =>
              !hideMinutes
                ? minuteRef.current?.focus()
                : hourRef.current?.focus()
            }
          />
        </div>
      )}
      <div className="flex h-full  items-center">
        <Clock className=" h-4 w-4" />
      </div>
    </div>
  );
}
