"use client";

import { useState, useRef, useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDebounce } from "@uidotdev/usehooks";

interface StandaloneAsyncSelectProps {
  value?: string | number | null;
  onChange: (value: string | null) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  truncateText?: boolean;
  queryKey: (string | number)[];
  fetcher: (params: {
    page: number;
    size: number;
    search: string;
  }) => Promise<any>;
  getLabel: (item: any) => string;
  getValue: (item: any) => string;
  renderOption?: (item: any) => React.ReactNode;
}

export default function StandaloneAsyncSelect({
  value,
  onChange,
  label,
  placeholder = "Select an option...",
  disabled = false,
  className = "w-[300px]",
  truncateText = true,
  queryKey,
  fetcher,
  getLabel,
  getValue,
  renderOption,
}: StandaloneAsyncSelectProps) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearchValue = useDebounce(searchValue, 300);

  const observerTarget = useRef<HTMLDivElement>(null);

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

  const selectedItem =
    items.find((item) => getValue(item) === value?.toString()) ||
    (value !== null && value !== undefined
      ? { label: "Selected", value: value }
      : null);

  const displayLabel =
    selectedItem && "label" in selectedItem && selectedItem.label === "Selected"
      ? value !== null && value !== undefined
        ? `ID: ${value}`
        : placeholder
      : selectedItem
        ? getLabel(selectedItem)
        : placeholder;

  return (
    <div className="flex flex-col gap-1">
      {label && <span className="text-sm font-medium">{label}</span>}
      <Popover modal open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            disabled={disabled}
            className={cn(
              className,
              "justify-between",
              (value === null || value === undefined) &&
                "text-muted-foreground",
            )}
          >
            <span className={cn(truncateText && "truncate")}>
              {displayLabel}
            </span>
            <div className="flex items-center ml-2 h-4 shrink-0 opacity-50">
              <ChevronsUpDown className="h-4 w-4" />
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className={cn("p-0 w-[--radix-popover-trigger-width]")}
          align="start"
        >
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={`Search...`}
              value={searchValue}
              onValueChange={setSearchValue}
            />
            <CommandList>
              {isLoading && (
                <div className="py-6 text-center text-sm text-muted-foreground flex items-center justify-center">
                  <Loader2 className="h-4 w-4 animate-spin mr-2" /> Loading...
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
                      value={itemValue}
                      onSelect={() => {
                        onChange(itemValue);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          itemValue === value?.toString()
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
                      <Loader2 className="h-3 w-3 animate-spin mr-1" /> Loading
                      more...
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
    </div>
  );
}
