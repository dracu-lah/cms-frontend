"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  CheckIcon,
  XCircle,
  ChevronDown,
  XIcon,
  WandSparkles,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useDebounce } from "@uidotdev/usehooks";

const multiSelectVariants = (variant: string) => {
  const baseClasses =
    "m-1 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300";
  const variants: Record<string, string> = {
    default: "border-foreground/10 text-foreground bg-card hover:bg-card/80",
    secondary:
      "border-foreground/10 bg-secondary text-secondary-foreground hover:bg-secondary/80",
    destructive:
      "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
    inverted: "inverted",
  };
  return `${baseClasses} ${variants[variant] || variants.default}`;
};

interface StandaloneAsyncMultiSelectProps {
  value?: (string | number)[];
  onChange: (value: (string | number)[]) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  queryKey: (string | number)[];
  fetcher: (params: {
    page: number;
    size: number;
    search: string;
  }) => Promise<any>;
  getLabel: (item: any) => string;
  getValue: (item: any) => string;
  renderOption?: (item: any) => React.ReactNode;

  // New UI props
  variant?: "default" | "secondary" | "destructive" | "inverted";
  animation?: number;
  maxCount?: number;
  modalPopover?: boolean;
}

export default function StandaloneAsyncMultiSelect({
  value = [],
  onChange,
  label,
  placeholder = "Select options",
  disabled = false,
  className,
  queryKey,
  fetcher,
  getLabel,
  getValue,
  renderOption,
  variant = "default",
  animation = 0,
  maxCount = 2,
  modalPopover = false,
}: StandaloneAsyncMultiSelectProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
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
    queryKey: [...queryKey, debouncedSearchValue, "dropdown-multi"],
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

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      setIsPopoverOpen(true);
    } else if (event.key === "Backspace" && !event.currentTarget.value) {
      const newSelectedValues = [...value];
      newSelectedValues.pop();
      onChange(newSelectedValues);
    }
  };

  const toggleOption = (optionValue: string | number) => {
    const stringValue = optionValue.toString();
    const currentValues = value.map((v) => v.toString());

    if (currentValues.includes(stringValue)) {
      onChange(value.filter((v) => v.toString() !== stringValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const handleClear = () => {
    onChange([]);
  };

  const handleTogglePopover = () => {
    setIsPopoverOpen((prev) => !prev);
  };

  const clearExtraOptions = () => {
    const newSelectedValues = value.slice(0, maxCount);
    onChange(newSelectedValues);
  };

  const toggleAll = () => {
    const loadedValues = items.map((item) => getValue(item));
    const allLoadedSelected = loadedValues.every((v) =>
      value.map((val) => val.toString()).includes(v.toString()),
    );

    if (allLoadedSelected) {
      handleClear();
    } else {
      const newValues = [...value];
      loadedValues.forEach((v) => {
        if (!newValues.map((val) => val.toString()).includes(v.toString())) {
          // We assume string here as getValue returns string
          newValues.push(v);
        }
      });
      // We need to cast back to string|number.
      const uniqueValues = Array.from(new Set(newValues));
      onChange(uniqueValues);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {label && <span className="text-sm font-medium">{label}</span>}
      <Popover
        open={isPopoverOpen}
        onOpenChange={setIsPopoverOpen}
        modal={modalPopover}
      >
        <PopoverTrigger asChild>
          <Button
            onClick={handleTogglePopover}
            disabled={disabled}
            className={cn(
              "flex h-auto min-h-10 w-full items-center justify-between rounded-md border dark:bg-input/30 bg-inherit p-1 hover:bg-inherit",
              className,
            )}
          >
            {value.length > 0 ? (
              <div className="flex w-full items-center justify-between">
                <div className="flex flex-wrap items-center">
                  {value.slice(0, maxCount).map((v) => {
                    const stringVal = v.toString();
                    const item = items.find((i) => getValue(i) === stringVal);
                    const labelStr = item ? getLabel(item) : stringVal;

                    return (
                      <Badge
                        key={stringVal}
                        className={cn(
                          isAnimating ? "animate-bounce" : "",
                          multiSelectVariants(variant),
                        )}
                        style={{ animationDuration: `${animation}s` }}
                      >
                        {labelStr}
                      </Badge>
                    );
                  })}
                  {value.length > maxCount && (
                    <Badge
                      className={cn(
                        "border-foreground/1 bg-transparent text-foreground hover:bg-transparent",
                        isAnimating ? "animate-bounce" : "",
                        multiSelectVariants(variant),
                      )}
                      style={{ animationDuration: `${animation}s` }}
                    >
                      {`+ ${value.length - maxCount} more`}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <Separator
                    orientation="vertical"
                    className="flex h-full min-h-6"
                  />
                  <ChevronDown className="mx-2 h-4 cursor-pointer text-muted-foreground" />
                </div>
              </div>
            ) : (
              <div className="mx-auto flex w-full items-center justify-between">
                <span className="mx-3 text-sm text-muted-foreground">
                  {placeholder}
                </span>
                <ChevronDown className="mx-2 h-4 cursor-pointer text-muted-foreground" />
              </div>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align="start"
          onEscapeKeyDown={() => setIsPopoverOpen(false)}
        >
          <Command shouldFilter={false}>
            <CommandInput
              placeholder="Search..."
              onKeyDown={handleInputKeyDown}
              value={searchValue}
              onValueChange={setSearchValue}
            />
            <CommandList>
              {isLoading && (
                <div className="py-6 text-center text-sm text-muted-foreground flex items-center justify-center">
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Loading...
                </div>
              )}
              {isError && (
                <div className="py-6 text-center text-sm text-destructive">
                  Error loading items.
                </div>
              )}
              {!isLoading && items.length === 0 && (
                <CommandEmpty>No results found.</CommandEmpty>
              )}

              <CommandGroup>
                {!isLoading && items.length > 0 && (
                  <CommandItem
                    key="all"
                    onSelect={toggleAll}
                    className="cursor-pointer"
                  >
                    <div
                      className={cn(
                        "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                        items.every((i) =>
                          value.map((v) => v.toString()).includes(getValue(i)),
                        )
                          ? "bg-primary text-primary-foreground"
                          : "opacity-50 [&_svg]:invisible",
                      )}
                    >
                      <CheckIcon className="h-4 w-4" />
                    </div>
                    <span>(Select All Loaded)</span>
                  </CommandItem>
                )}

                {items.map((item: any) => {
                  const itemValue = getValue(item);
                  const itemLabel = getLabel(item);
                  const isSelected = value
                    .map((v) => v.toString())
                    .includes(itemValue);

                  return (
                    <CommandItem
                      key={itemValue}
                      onSelect={() => toggleOption(itemValue)}
                      className="cursor-pointer"
                    >
                      <div
                        className={cn(
                          "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "opacity-50 [&_svg]:invisible",
                        )}
                      >
                        <CheckIcon className="h-4 w-4" />
                      </div>
                      {renderOption ? (
                        renderOption(item)
                      ) : (
                        <span>{itemLabel}</span>
                      )}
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
                      <Loader2 className="h-3 w-3 animate-spin mr-1" />
                      Loading more...
                    </span>
                  ) : (
                    "Scroll to load more"
                  )}
                </div>
              )}

              <CommandSeparator />
              <CommandGroup>
                <div className="flex items-center justify-between">
                  {value.length > 0 && (
                    <>
                      <CommandItem
                        onSelect={handleClear}
                        className="flex-1 cursor-pointer justify-center"
                      >
                        Clear
                      </CommandItem>
                      <Separator
                        orientation="vertical"
                        className="flex h-full min-h-6"
                      />
                    </>
                  )}
                  <CommandItem
                    onSelect={() => setIsPopoverOpen(false)}
                    className="max-w-full flex-1 cursor-pointer justify-center"
                  >
                    Close
                  </CommandItem>
                </div>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
        {animation > 0 && value.length > 0 && (
          <WandSparkles
            className={cn(
              "my-2 h-3 w-3 cursor-pointer bg-background text-foreground",
              isAnimating ? "" : "text-muted-foreground",
            )}
            onClick={() => setIsAnimating(!isAnimating)}
          />
        )}
      </Popover>
    </div>
  );
}
