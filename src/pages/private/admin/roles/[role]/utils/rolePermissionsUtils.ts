import type { MenuItemNode } from "@/services/types";
import { MenuItem } from "@/components/SideMenu/menuConfig/types";

/**
 * Merges static menu configuration with dynamic permission data from the API.
 */
export function mergeMenuWithPermissions(
  menuConfig: MenuItem[],
  apiNodes: MenuItemNode[] | null | undefined,
): MenuItemNode[] {
  if (!apiNodes?.length) return [];

  // Create a map for quick lookup by menuKey from the API response
  const apiNodeMap = new Map<string, MenuItemNode>();

  const flattenApiNodes = (nodes: MenuItemNode[]) => {
    nodes.forEach((node) => {
      if (node.menuKey) {
        apiNodeMap.set(node.menuKey, node);
      }
      // Check both submenus and children as the API might use either
      const children = node.submenus || node.children;
      if (children?.length) {
        flattenApiNodes(children);
      }
    });
  };

  flattenApiNodes(apiNodes);

  const merge = (configItems: MenuItem[]): MenuItemNode[] => {
    return configItems.map((item) => {
      const apiNode = apiNodeMap.get(item.menuKey);

      return {
        ...apiNode,
        id: apiNode?.id,
        menuKey: item.menuKey,
        label: item.label,
        icon: item.icon,
        availablePermissions: apiNode?.availablePermissions || [],
        permissions: apiNode?.permissions || [],
        children: item.subMenu ? merge(item.subMenu) : undefined,
      } as MenuItemNode;
    });
  };

  return merge(menuConfig);
}

/**
 * Sorts role tree by displayOrder (if available) and recurses into children.
 */
export function sortRoleTree(
  nodes: MenuItemNode[] | null | undefined,
): MenuItemNode[] {
  if (!nodes?.length) return [];

  return [...nodes]
    .sort((a, b) => (a.id ?? 0) - (b.id ?? 0)) // Fallback to ID sorting
    .map((node) => ({
      ...node,
      children: node.children?.length ? sortRoleTree(node.children) : undefined,
    }));
}

/**
 * Collects all assigned permission IDs from the tree.
 */
export function collectAssignedPermissionIds(
  nodes: MenuItemNode[] | null | undefined,
): number[] {
  if (!nodes?.length) return [];

  const ids: number[] = [];
  const traverse = (items: MenuItemNode[]) => {
    for (const item of items) {
      if (item.permissions) {
        for (const p of item.permissions) ids.push(p.id);
      }
      if (item.children) traverse(item.children);
    }
  };

  traverse(nodes);
  return ids;
}

/**
 * Collects all available permission IDs for a node and all its descendants.
 */
export function getAllPermissionIdsInSubtree(node: MenuItemNode): number[] {
  const ids: number[] = node.availablePermissions?.map((p) => p.id) ?? [];
  
  const traverse = (children: MenuItemNode[]) => {
    for (const child of children) {
      if (child.availablePermissions) {
        for (const p of child.availablePermissions) ids.push(p.id);
      }
      if (child.children) traverse(child.children);
    }
  };

  if (node.children) traverse(node.children);
  return ids;
}
