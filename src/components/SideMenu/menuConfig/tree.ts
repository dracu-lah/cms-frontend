import routePath from "@/router/routePath";
import {
  LayoutDashboard,
  ShieldCheck,
  User,
  UserCog,
} from "lucide-react";
import menuKeys from "@/utils/constants/menuKeys";
import { MenuItem } from "./types";

export const menuConfig: MenuItem[] = [
  {
    menuKey: menuKeys.DASHBOARD,
    icon: LayoutDashboard,
    label: "Dashboard",
    route: routePath.dashboard,
  },
  {
    menuKey: menuKeys.ADMIN_SECURITY,
    icon: ShieldCheck,
    label: "Admin & Security",
    route: routePath.adminSecurity,
    subMenu: [
      {
        menuKey: menuKeys.USERS,
        icon: User,
        label: "Users",
        route: routePath.users,
      },
      {
        menuKey: menuKeys.ROLES,
        icon: UserCog,
        label: "Roles",
        route: routePath.roles,
      },
    ],
  },
];
