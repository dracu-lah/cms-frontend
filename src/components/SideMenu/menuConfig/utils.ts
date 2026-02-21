import { MenuItem, MenuConfigItem } from "./types";
import menuKeys from "@/utils/constants/menuKeys";

const ALLOWED_MENU_CODES = new Set(Object.values(menuKeys));

/**
 * Normalizes permission formats from various API response styles.
 */
const mapPermissions = (permissions: any[] | null | undefined): string[] => {
  if (!permissions || !Array.isArray(permissions)) return [];
  return permissions.map((p) =>
    typeof p === "string" ? p : p.permissionCode ?? p.code ?? p.key ?? p.displayName ?? String(p.id)
  );
};

/**
 * Flattens the menu config into a Set of enabled keys for O(1) lookups.
 * A key is considered enabled if its item has at least one permission code.
 */
export function getEnabledKeys(nodes: MenuConfigItem[]): Set<string> {
  const keys = new Set<string>();
  const traverse = (items: MenuConfigItem[]) => {
    for (const item of items) {
      if (item.permissionCodes.length > 0) {
        keys.add(item.menuKey);
        if (item.submenus) traverse(item.submenus);
      }
    }
  };
  traverse(nodes);
  return keys;
}

/**
 * Converts API menu tree to internal format in a single pass.
 */
export function convertApiMenuTree(apiNodes: any[] | null | undefined): MenuConfigItem[] {
  if (!apiNodes?.length) return [];

  return apiNodes.reduce<MenuConfigItem[]>((normalizedNodes, apiNode) => {
    const menuKey = apiNode.menuKey ?? apiNode.code ?? apiNode.key;
    if (menuKey == null || !ALLOWED_MENU_CODES.has(menuKey)) return normalizedNodes;

    const permissionCodes = mapPermissions(apiNode.permissions ?? apiNode.currentPermissions);
    const subNodes = apiNode.children || apiNode.submenus;
    
    normalizedNodes.push({
      menuKey,
      availablePermissionCodes: mapPermissions(apiNode.availablePermissions),
      permissionCodes,
      submenus: subNodes?.length ? convertApiMenuTree(subNodes) : undefined,
    });
    
    return normalizedNodes;
  }, []);
}

/**
 * Creates a flat lookup map of menu items by their menuKey.
 */
export function createMenuLookup(nodes: MenuConfigItem[]): Map<string, MenuConfigItem> {
  const lookup = new Map<string, MenuConfigItem>();
  const traverse = (items: MenuConfigItem[]) => {
    for (const item of items) {
      lookup.set(item.menuKey, item);
      if (item.submenus) traverse(item.submenus);
    }
  };
  traverse(nodes);
  return lookup;
}

/**
 * Recursively filters the static menu tree based on the user's enabled menu keys.
 */
export const reduceMenuItems = (
  menuItem: MenuItem,
  allowedKeys: Set<string> | MenuConfigItem[],
): MenuItem | null => {
  // Normalize allowedKeys to a Set once at the entry point
  if (Array.isArray(allowedKeys)) {
    return reduceMenuItems(menuItem, getEnabledKeys(allowedKeys));
  }

  if (!allowedKeys.has(menuItem.menuKey)) return null;

  if (menuItem.subMenu) {
    const filteredSubMenu = menuItem.subMenu
      .map((subItem) => reduceMenuItems(subItem, allowedKeys))
      .filter((item): item is MenuItem => item !== null);

    // Prune parent if all children are filtered out
    if (filteredSubMenu.length === 0) return null;

    return { ...menuItem, subMenu: filteredSubMenu };
  }

  return menuItem;
};
