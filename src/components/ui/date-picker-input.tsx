import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import React from "react";

export interface DatePickerInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  value: string;
  onChange: (value: string) => void;
  type?: "day" | "month" | "year"; // Renamed from picker to avoid confusion with old props, but logically same
  onRightFocus?: () => void;
  onLeftFocus?: () => void;
  onArrow?: (direction: "up" | "down") => void;
}

const DatePickerInput = React.forwardRef<
  HTMLInputElement,
  DatePickerInputProps
>(
  (
    {
      className,
      value,
      onChange,
      type = "day",
      onRightFocus,
      onLeftFocus,
      onArrow,
      onKeyDown,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      // Only allow numbers
      if (!/^\d*$/.test(val)) return;

      // Limit length
      const maxLength = type === "year" ? 4 : 2;
      if (val.length > maxLength) return;

      onChange(val);

      // Auto-advance logic
      if (type !== "year") {
        if (val.length === 2) {
          onRightFocus?.();
        }
      } else {
        if (val.length === 4) {
          onRightFocus?.();
        }
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Tab") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        onRightFocus?.();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onLeftFocus?.();
        return;
      }

      if (["ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        onArrow?.(e.key === "ArrowUp" ? "up" : "down");
        return;
      }

      if (e.key === "Backspace") {
        if (value === "") {
          onLeftFocus?.();
        }
      }
    };

    return (
      <Input
        ref={ref}
        className={cn(
          "text-center font-mono text-base tabular-nums caret-transparent focus:bg-accent focus:text-accent-foreground [&::-webkit-inner-spin-button]:appearance-none",
          type === "year" ? "w-[64px]" : "w-[48px]",
          className,
        )}
        value={value}
        onChange={handleInputChange}
        type="tel"
        inputMode="decimal"
        onKeyDown={(e) => {
          onKeyDown?.(e);
          handleKeyDown(e);
        }}
        onBlur={onBlur}
        onFocus={(e) => {
          e.target.select();
          props.onFocus?.(e);
        }}
        {...props}
      />
    );
  },
);

DatePickerInput.displayName = "DatePickerInput";

export { DatePickerInput };
