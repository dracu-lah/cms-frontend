import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext, FieldValues, Path } from "react-hook-form";
import { TimePicker } from "@/components/ui/time-picker";
import { cn } from "@/lib/utils";

interface TimePickerFormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  className?: string;
  format?: "12h" | "24h";
  required?: boolean;
  hideMinutes?: boolean;
}

export default function TimePickerFormField<T extends FieldValues>({
  name,
  label,
  className,
  format = "24h",
  required,
  hideMinutes,
}: TimePickerFormFieldProps<T>) {
  const { control } = useFormContext<T>();

  return (
    <FormField
      key={name}
      name={name}
      control={control}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          {label && (
            <FormLabel>
              {label} {required && <span className="text-destructive">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <TimePicker
              value={field.value}
              onChange={field.onChange}
              format={format}
              className={cn(className)}
              hideMinutes={hideMinutes}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
