import { useLocation, NavLink } from "react-router";
import { useMemo, useState, useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import routePath from "@/router/routePath";
import { cn } from "@/lib/utils";
import type { MenuItem as MenuItemType } from "./menuConfig";
import { Circle } from "lucide-react";

interface MenuItemProps {
  item: MenuItemType;
  isCollapsed: boolean;
}

// Helper component for recursive rendering in collapsed state
const CollapsedItem = ({ item }: { item: MenuItemType }) => {
  const Icon = item.icon;

  if (item.subMenu && item.subMenu.length > 0) {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger className="cursor-pointer">
          {Icon ? <Icon className="mr-2 h-4 w-4" /> : null}
          <span>{item.label}</span>
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          {item.subMenu.map((subItem, idx) => (
            <CollapsedItem key={idx} item={subItem} />
          ))}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }

  return (
    <DropdownMenuItem asChild>
      <NavLink
        to={item.route || "#"}
        className={({ isActive }) =>
          cn(
            "cursor-pointer w-full flex items-center",
            isActive && "bg-accent text-accent-foreground",
          )
        }
      >
        {Icon ? <Icon className="mr-2 h-4 w-4" /> : null}
        <span>{item.label}</span>
      </NavLink>
    </DropdownMenuItem>
  );
};

export default function MenuItem({ item, isCollapsed }: MenuItemProps) {
  const location = useLocation();

  const isActive = useMemo(() => {
    if (item.route) {
      if (item.route === routePath.dashboard) {
        return location.pathname === routePath.dashboard;
      }
      return (
        location.pathname === item.route ||
        location.pathname.startsWith(item.route)
      );
    }
    // Check submenus (recursive check ideally, but single level for top parent active state is usually enough for accordion trigger highlight)
    // Deep check for active state could be added if needed for parent highlighting
    const checkActive = (subItems: MenuItemType[]): boolean => {
      return subItems.some((sub) => {
        if (sub.route) {
          if (sub.route === routePath.dashboard)
            return location.pathname === routePath.dashboard;
          if (
            location.pathname === sub.route ||
            location.pathname.startsWith(sub.route)
          )
            return true;
        }
        if (sub.subMenu) return checkActive(sub.subMenu);
        return false;
      });
    };

    if (item.subMenu) {
      return checkActive(item.subMenu);
    }
    return false;
  }, [location.pathname, item]);

  const Icon = item.icon;

  const [accordionValue, setAccordionValue] = useState(
    isActive ? item.menuKey : "",
  );

  useEffect(() => {
    if (isActive) {
      setAccordionValue(item.menuKey);
    }
  }, [isActive, item.menuKey]);

  // Render Collapsed State
  if (isCollapsed) {
    if (item.subMenu) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-md cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground",
                isActive &&
                  "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
              )}
            >
              {Icon ? <Icon size={18} /> : <Circle size={10} />}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="right"
            align="start"
            className="min-w-[180px]"
          >
            <DropdownMenuLabel>{item.label}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {item.subMenu.map((subItem, idx) => (
              <CollapsedItem key={subItem.menuKey || idx} item={subItem} />
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <NavLink
            to={item.route || "#"}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-accent-foreground",
              isActive &&
                "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
            )}
          >
            {Icon ? <Icon size={18} /> : <Circle size={10} />}
            <span className="sr-only">{item.label}</span>
          </NavLink>
        </TooltipTrigger>
        <TooltipContent side="right">{item.label}</TooltipContent>
      </Tooltip>
    );
  }

  // Render Expanded State
  if (item.subMenu) {
    return (
      <Accordion
        type="single"
        collapsible
        value={accordionValue}
        onValueChange={setAccordionValue}
        className="w-full"
      >
        <AccordionItem value={item.menuKey} className="border-none">
          <AccordionTrigger
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground no-underline hover:no-underline",
              isActive && "text-primary",
            )}
          >
            <div className="flex items-center gap-2">
              {Icon ? <Icon size={18} /> : <Circle size={8} />}
              <span>{item.label}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-0 pl-4">
            <div className="flex flex-col gap-1 pt-1 border-l ml-4 pl-2">
              {item.subMenu.map((subItem, idx) => (
                <MenuItem key={subItem.menuKey || idx} item={subItem} isCollapsed={false} />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }

  return (
    <NavLink
      to={item.route || "#"}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
        isActive && "bg-secondary text-secondary-foreground font-semibold",
      )}
    >
      {Icon ? <Icon size={18} /> : <Circle size={8} />}
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}
