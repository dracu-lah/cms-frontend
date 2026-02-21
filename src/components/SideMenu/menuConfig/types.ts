import { LucideIcon } from "lucide-react";

export interface MenuItem {
  menuKey: string;
  icon?: LucideIcon | null;
  label: string;
  route?: string;
  subMenu?: MenuItem[];
}

export interface MenuConfigItem {
  menuKey: string;
  availablePermissionCodes: string[];
  permissionCodes: string[];
  submenus?: MenuConfigItem[];
}
