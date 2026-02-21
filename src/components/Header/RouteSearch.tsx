import { useState, useMemo, useEffect, useCallback } from "react";
import { Search, ArrowRight, FileText, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useMenuConfig } from "@/hooks/usePagePermissions";
import {
  menuConfig,
  reduceMenuItems,
  getEnabledKeys,
  type MenuItem,
} from "@/components/SideMenu/menuConfig";
import { permissionBased } from "@/utils/constants";
import { useNavigate } from "react-router";
import { cn } from "@/lib/utils";

// Helper to flatten menu items for search results
const flattenMenuItems = (items: MenuItem[]) => {
  const flattened: {
    label: string;
    route: string;
    icon?: LucideIcon | null;
  }[] = [];

  const processItem = (item: MenuItem, parentLabel = "") => {
    const currentLabel = parentLabel
      ? `${parentLabel} > ${item.label}`
      : item.label;

    if (item.route) {
      flattened.push({
        label: currentLabel,
        route: item.route,
        icon: item.icon,
      });
    }

    if (item.subMenu) {
      item.subMenu.forEach((subItem) => processItem(subItem, currentLabel));
    }
  };

  items.forEach((item) => processItem(item));
  return flattened;
};

export default function RouteSearch() {
  const navigate = useNavigate();
  const { data: menuConfigData, isLoading } = useMenuConfig();
  const [open, setOpen] = useState(false);

  const normalizedMenuTree = menuConfigData?.tree;

  const enabledKeys = useMemo(
    () => (normalizedMenuTree ? getEnabledKeys(normalizedMenuTree) : new Set<string>()),
    [normalizedMenuTree],
  );

  const filteredRoutes = useMemo(() => {
    const items =
      permissionBased && normalizedMenuTree?.length
        ? (menuConfig
            .map((item) => reduceMenuItems(item, enabledKeys))
            .filter(Boolean) as MenuItem[])
        : menuConfig;
    return flattenMenuItems(items);
  }, [enabledKeys, normalizedMenuTree]);

  // Keyboard shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  if (isLoading) {
    return (
      <Button
        variant="outline"
        size="icon"
        disabled
        className="h-9 w-9 shrink-0"
      >
        <Skeleton className="h-4 w-4 rounded-full" />
      </Button>
    );
  }

  return (
    <>
      <Button
        variant="outline"
        className={cn(
          "relative h-9 w-9 p-0 md:h-9 md:w-64 md:justify-start md:px-3 text-muted-foreground",
          "bg-background/50 hover:bg-background/80 transition-colors",
        )}
        onClick={() => setOpen(true)}
      >
        <Search className="h-4 w-4 md:mr-2" />
        <span className="hidden md:inline-flex">Search routes...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 md:flex">
          <span className="text-xs">Ctrl</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {filteredRoutes.map((route) => {
              const Icon = route.icon || FileText;
              return (
                <CommandItem
                  key={route.route}
                  value={route.label}
                  onSelect={() => {
                    runCommand(() => navigate(route.route));
                  }}
                >
                  <Icon className="mr-2 h-4 w-4 hover:text-white" />
                  <span>{route.label}</span>
                  <ArrowRight className="ml-auto h-4 w-4 opacity-0 group-data-[selected=true]:opacity-50" />
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
