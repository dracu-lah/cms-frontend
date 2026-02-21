"use client";

import { useState, useRef, useEffect } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useFormContext, Path, FieldValues, PathValue } from "react-hook-form";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDebounce } from "@uidotdev/usehooks";

interface AsyncSelectFormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  truncateText?: boolean;
  queryKey: (string | number)[];
  fetcher: (params: {
    page: number;
    size: number;
    search: string;
  }) => Promise<any>;
  fetchOptionById?: (id: string) => Promise<any>;
  getLabel: (item: any) => string;
  getValue: (item: any) => string;
  renderOption?: (item: any) => React.ReactNode;
}

export default function AsyncSelectFormField<T extends FieldValues>({
  name,
  label,
  placeholder = "Select an option...",
  description,
  disabled = false,
  required = false,
  className = "w-[300px]",
  truncateText = true,
  queryKey,
  fetcher,
  fetchOptionById,
  getLabel,
  getValue,
  renderOption,
}: AsyncSelectFormFieldProps<T>) {
  const form = useFormContext<T>();
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearchValue = useDebounce(searchValue, 300);

  const observerTarget = useRef<HTMLDivElement>(null);

  const selectedValue = form.watch(name);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: [...queryKey, debouncedSearchValue, "dropdown"],
    queryFn: async ({ pageParam = 0 }) => {
      return fetcher({
        page: pageParam,
        size: 20,
        search: debouncedSearchValue,
      });
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const content = lastPage?.data?.content || lastPage?.data || [];
      const isLast = lastPage?.data?.last;

      if (typeof isLast === "boolean") {
        return isLast ? undefined : allPages.length;
      }

      if (Array.isArray(content) && content.length < 20) {
        return undefined;
      }

      return allPages.length;
    },
    enabled: true,
  });

  const items =
    data?.pages.flatMap((page) => {
      return (
        page?.data?.content ||
        (Array.isArray(page?.data) ? page.data : []) ||
        []
      );
    }) || [];

  const itemInList = items.find((item) => getValue(item) === selectedValue);

  const {
    data: specificItem,
    isError: isSpecificError,
    isLoading: isLoadingSpecific,
  } = useQuery({
    queryKey: [...queryKey, "specific", selectedValue],
    queryFn: () => fetchOptionById!(selectedValue),
    enabled:
      !!selectedValue &&
      !!fetchOptionById &&
      !itemInList &&
      selectedValue !== null,
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (isSpecificError && selectedValue) {
      form.setValue(name, null as PathValue<T, Path<T>>, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [isSpecificError, selectedValue, name, form]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const selectedItem = itemInList || specificItem;

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          {label && (
            <FormLabel>
              {label} {required && <span className="text-destructive">*</span>}
            </FormLabel>
          )}
          <Popover modal open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  disabled={disabled}
                  className={cn(
                    className,
                    "justify-between",
                    !field.value && "text-muted-foreground",
                    "w-full",
                  )}
                >
                  <span className={cn(truncateText && "truncate")}>
                    {selectedItem
                      ? getLabel(selectedItem)
                      : field.value || placeholder}
                  </span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent
              className={cn("p-0 w-[--radix-popover-trigger-width]")}
              align="start"
            >
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder={`Search ${label ?? ""}...`}
                  value={searchValue}
                  onValueChange={setSearchValue}
                />
                <CommandList>
                  {isLoading && (
                    <div className="py-6 text-center text-sm text-muted-foreground flex items-center justify-center">
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />{" "}
                      Loading...
                    </div>
                  )}
                  {isError && (
                    <div className="py-6 text-center text-sm text-destructive">
                      Error loading items.
                    </div>
                  )}
                  {!isLoading && items.length === 0 && (
                    <CommandEmpty>No items found.</CommandEmpty>
                  )}
                  <CommandGroup>
                    {items.map((item: any) => {
                      const itemValue = getValue(item);
                      const itemLabel = getLabel(item);
                      return (
                        <CommandItem
                          key={itemValue}
                          value={itemValue} // cmdk uses value for selection
                          onSelect={() => {
                            form.setValue(
                              name,
                              itemValue as PathValue<T, Path<T>>,
                              { shouldValidate: true, shouldDirty: true },
                            );
                            setOpen(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              itemValue === field.value
                                ? "opacity-100"
                                : "opacity-0",
                            )}
                          />
                          {renderOption ? renderOption(item) : itemLabel}
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                  {hasNextPage && (
                    <div
                      ref={observerTarget}
                      className="py-2 text-center text-xs text-muted-foreground"
                    >
                      {isFetchingNextPage ? (
                        <span className="flex items-center justify-center">
                          <Loader2 className="h-3 w-3 animate-spin mr-1" />{" "}
                          Loading more...
                        </span>
                      ) : (
                        "Scroll to load more"
                      )}
                    </div>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
