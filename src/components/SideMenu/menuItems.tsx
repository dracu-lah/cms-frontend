import { useMenuConfig } from "@/hooks/usePagePermissions";
import MenuItem from "./MenuItem";
import {
  menuConfig,
  reduceMenuItems,
  getEnabledKeys,
  type MenuItem as MenuItemType,
} from "./menuConfig";
import { Skeleton } from "@/components/ui/skeleton";
import { permissionBased } from "@/utils/constants";
import { cn } from "@/lib/utils";

interface MenuItemsProps {
  isCollapsed: boolean;
}

const MenuItems = ({ isCollapsed }: MenuItemsProps) => {
  const { data: menuConfigData, isLoading, error } = useMenuConfig();

  if (isLoading) {
    return (
      <div className="w-full space-y-2 px-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "flex opacity-40 items-center gap-3 py-2",
              isCollapsed ? "justify-center" : "px-2",
            )}
          >
            <Skeleton className="h-8 w-8 rounded-md shrink-0" />
            {!isCollapsed && <Skeleton className="h-4 w-32" />}
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    console.error("Error loading menu configuration:", error);
    return (
      <div className="w-full p-4 text-sm text-destructive text-center">
        {isCollapsed ? "!" : "Error loading menu"}
      </div>
    );
  }

  const normalizedMenuConfig = menuConfigData?.tree;
  const enabledKeys = normalizedMenuConfig ? getEnabledKeys(normalizedMenuConfig) : new Set<string>();

  const menuItems: MenuItemType[] =
    permissionBased && normalizedMenuConfig?.length
      ? (menuConfig
          .map((item) => reduceMenuItems(item, enabledKeys))
          .filter(Boolean) as MenuItemType[])
      : menuConfig;

  return (
    <ul className="flex flex-col gap-1 px-2">
      {menuItems.map((item, index) => (
        <MenuItem
          key={item.menuKey || index}
          item={item}
          isCollapsed={isCollapsed}
        />
      ))}
    </ul>
  );
};

export default MenuItems;
