import { useFormContext, FieldValues, Path } from "react-hook-form";
import { useState } from "react";
import { getDaysInMonth } from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { DateSegment } from "@/components/ui/date-segment";

interface DatePickerFormFieldProps<T extends FieldValues> {
  name: Path<T>;
  placeholder?: string;
  label?: string;
  required?: boolean;
  description?: string;
  className?: string;
  modal?: boolean;
  disabled?: boolean;
}

export default function DatePickerFormField<T extends FieldValues>({
  name,
  label,
  required,
  description,
  className,
  modal = true,
  disabled,
}: DatePickerFormFieldProps<T>) {
  const { control } = useFormContext<T>();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState<Date>(new Date());

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        // Sync month with value when value changes
        // We use a simplified effect here or just update month when opening popover?
        // Better: update month when field.value changes.
        // But we can't use hooks inside render callback easily (rules of hooks).
        // We should lift this logic up or use a wrapper.
        // Actually, we can use a small wrapper component inside render?
        // Or just pass 'month' prop to Calendar derived from field.value?
        // If we pass 'month={field.value || month}', it will jump to selection.
        // But if field.value is undefined, it uses 'month' state (for navigation).

        // Let's use a small effect component or just manage it in the parent if possible?
        // Parent doesn't know field value easily without watch.
        // We can use useWatch or control._formValues?
        // useFormContext gives watch.

        // Alternative: Calendar 'defaultMonth' works on mount.
        // But we want dynamic update.
        // 'month' prop is the way.

        // We need to manage 'month' state for navigation when no selection exists,
        // OR when user navigates away from selection.
        // If we force 'month={field.value}', user CANNOT navigate away from selection (it snaps back).
        // So we only want to update 'month' when field.value *changes*.

        // Since we are inside render prop, we can't easily use useEffect.
        // Let's refactor to extract the inner part to a component?
        // "DatePickerContent"

        return (
          <FormItem className="flex flex-col">
            {label && (
              <FormLabel>
                {label}{" "}
                {required && <span className="text-destructive">*</span>}
              </FormLabel>
            )}
            <div className="flex items-center gap-0">
              <FormControl>
                <DateSegment
                  date={field.value}
                  setDate={field.onChange}
                  className={className}
                  disabled={disabled}
                />
              </FormControl>
              <DatePickerPopover
                value={field.value}
                onChange={field.onChange}
                open={open}
                setOpen={setOpen}
                modal={modal}
                disabled={disabled}
              />
            </div>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}

// Extracted component to allow hooks
function DatePickerPopover({
  value,
  onChange,
  open,
  setOpen,
  modal,
  disabled,
}: {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  modal: boolean;
  disabled?: boolean;
}) {
  const [month, setMonth] = useState<Date>(value || new Date());

  // Update view when value changes (e.g. typing)
  // We compare time to avoid loops or unnecessary jumps if user is just navigating
  // But if value changes externally (typing), we WANT to jump.
  // How to distinguish typing from clicking a day?
  // If I click a day, value changes. I want to stay on that month.
  // So usually fine.
  // Only issue: If I navigate to next month (view changes), but don't select. Value is old.
  // Then I select. Value changes. Month is already correct.
  // If I type "Jan 2025". Value changes. Month (view) was "Dec 2023". We want jump.
  // So: Sync month to value whenever value changes.

  // We store the last value to detect change
  const [lastValue, setLastValue] = useState(value);
  if (value !== lastValue) {
    setLastValue(value);
    if (value) {
      setMonth(value);
    }
  }

  const handleMonthChange = (newMonth: Date) => {
    setMonth(newMonth);

    // Also update selection if value exists (preserve day logic)
    if (!value) return;

    const current = new Date(value);
    const targetMonth = newMonth.getMonth();
    const targetYear = newMonth.getFullYear();

    const daysInTargetMonth = getDaysInMonth(new Date(targetYear, targetMonth));
    let day = current.getDate();
    if (day > daysInTargetMonth) day = daysInTargetMonth;

    const newDate = new Date(targetYear, targetMonth, day);
    onChange(newDate);
  };

  return (
    <Popover open={open} onOpenChange={setOpen} modal={modal}>
      <PopoverTrigger asChild>
        <Button
          disabled={disabled}
          variant="outline"
          size="icon"
          className={cn(!value && "text-muted-foreground", "rounded-l-none")}
        >
          <CalendarIcon className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar
          selected={value}
          onSelect={(date) => {
            onChange(date);
            setOpen(false);
          }}
          month={month}
          onMonthChange={handleMonthChange}
          mode="single"
          captionLayout="dropdown"
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
