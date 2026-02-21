import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface FilterItem {
  id: string;
  label: string;
  isActive: boolean;
  onClear: () => void;
}

interface ActiveFiltersProps {
  filters: FilterItem[];
  onClearAll?: () => void;
  className?: string;
  label?: string;
}

const FilterBadge = ({
  label,
  isActive,
  onClear,
}: {
  label: string;
  isActive: boolean;
  onClear: () => void;
}) => {
  if (!isActive) return null;

  return (
    <Badge variant="secondary">
      {label}
      <button
        onClick={onClear}
        className="ml-1 rounded-full outline-none ring-offset-background transition-colors hover:bg-muted-foreground/20 focus:ring-2 focus:ring-ring focus:ring-offset-2"
        aria-label={`Clear ${label} filter`}
      >
        <X size={14} />
      </button>
    </Badge>
  );
};

export const ActiveFilters = ({
  filters,
  onClearAll,
  className,
  label = "Active filters:",
}: ActiveFiltersProps) => {
  const activeFilters = filters.filter((f) => f.isActive);

  if (activeFilters.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="text-sm font-medium">{label}</span>
      {activeFilters.map((filter) => (
        <FilterBadge
          key={filter.id}
          label={filter.label}
          isActive={filter.isActive}
          onClear={filter.onClear}
        />
      ))}

      {activeFilters.length > 1 && onClearAll && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="ml-2 h-7 px-2 text-xs"
        >
          Clear All
        </Button>
      )}
    </div>
  );
};
