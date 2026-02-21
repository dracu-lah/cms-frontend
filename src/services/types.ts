export interface LoginPayload {
  username?: string;
  password?: string;
}

export interface LoginApiResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    username: string;
    role: string;
    roleId: number;
    tenantId?: number;
  };
}

export interface MenuApiResponse {
  message: string;
  data: MenuItemNode[];
}

import { LucideIcon } from "lucide-react";

export interface MenuItemNode {
  id?: number;
  key?: string;
  menuKey?: string;
  code?: string;
  availablePermissions?: Permission[];
  permissions?: Permission[];
  submenus?: MenuItemNode[];
  children?: MenuItemNode[];
  label?: string;
  currentPermissions?: Permission[];
  icon?: LucideIcon | null;
}

export interface Permission {
  id: number;
  name?: string;
  code?: string;
  key?: string;
  enabled?: boolean;
  displayName?: string;
}

export interface Role {
  id: number;
  code: string;
  name: string;
  active: boolean;
  systemRole?: boolean;
}

export interface RoleResponse {
  success: boolean;
  message: string;
  data: Role;
}

export interface RolePageResponse {
  success: boolean;
  message: string;
  data: {
    content: Role[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
  };
}

export interface RolePayload {
  code: string;
  name: string;
  active: boolean;
  systemRole?: boolean;
}

export interface MenuItemNodeListResponse {
  success: boolean;
  message: string;
  data: MenuItemNode[];
}

export interface UpdatePermissionsPayload {
  permissionIds: number[];
}
