import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { ChevronRight, ChevronDown } from "lucide-react";
import { useState, useEffect, useMemo, memo } from "react";
import type { MenuItemNode } from "@/services/types";
import { getAllPermissionIdsInSubtree } from "../../../../utils/rolePermissionsUtils";

interface RolePermissionMenuItemProps {
  node: MenuItemNode;
  selectedPermissionIds: Set<number>;
  onPermissionToggle: (permissionId: number) => void;
  onBatchPermissionChange: (ids: number[], enabled: boolean) => void;
  depth?: number;
  expansionState?: "expanded" | "collapsed" | null;
}

const RolePermissionMenuItem = memo(
  ({
    node,
    selectedPermissionIds,
    onPermissionToggle,
    onBatchPermissionChange,
    depth = 0,
    expansionState = null,
  }: RolePermissionMenuItemProps) => {
    const [isExpanded, setIsExpanded] = useState(true);

    useEffect(() => {
      if (expansionState === "expanded") setIsExpanded(true);
      else if (expansionState === "collapsed") setIsExpanded(false);
    }, [expansionState]);

    const hasChildren = !!node.children?.length;
    const availablePermissions = node.availablePermissions ?? [];
    const label = node.label ?? node.menuKey ?? node.code ?? "Unknown";

    const allIdsInSubtree = useMemo(
      () => getAllPermissionIdsInSubtree(node),
      [node],
    );

    const isAnyInSubtreeSelected = useMemo(
      () => allIdsInSubtree.some((id) => selectedPermissionIds.has(id)),
      [allIdsInSubtree, selectedPermissionIds],
    );

    return (
      <div className="w-full">
        <div
          className={cn(
            "flex flex-col gap-4 py-3 px-4 transition-colors hover:bg-muted/30",
            depth === 0 && "bg-muted/5",
          )}
        >
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div
              className="flex min-w-0 flex-1 items-center gap-2"
              style={{ paddingLeft: `${depth * 1.5}rem` }}
            >
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex-shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted"
                >
                  {isExpanded ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </button>
              ) : (
                <div className="w-6 flex-shrink-0" />
              )}

              <div className="flex items-center gap-3 overflow-hidden">
                <Switch
                  checked={isAnyInSubtreeSelected}
                  onCheckedChange={(checked) =>
                    onBatchPermissionChange(allIdsInSubtree, checked)
                  }
                  id={`switch-${node.code || node.menuKey}`}
                  className="flex-shrink-0"
                />
                <label
                  htmlFor={`switch-${node.code || node.menuKey}`}
                  className={cn(
                    "cursor-pointer select-none truncate font-medium",
                    !isAnyInSubtreeSelected && "text-muted-foreground",
                    depth === 0 ? "text-base" : "text-sm",
                  )}
                >
                  {label}
                </label>
              </div>
            </div>

            {!hasChildren && availablePermissions.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pl-14 xl:pl-0">
                {availablePermissions.map((permission) => {
                  const isAssigned = selectedPermissionIds.has(permission.id);
                  const displayName =
                    permission.displayName ??
                    permission.permissionCode ??
                    permission.code ??
                    String(permission.id);

                  return (
                    <div
                      key={permission.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => onPermissionToggle(permission.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onPermissionToggle(permission.id);
                        }
                      }}
                      className={cn(
                        "group flex cursor-pointer select-none items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring outline-none",
                        isAssigned
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-input bg-background text-muted-foreground hover:border-foreground/30",
                      )}
                    >
                      <Checkbox
                        checked={isAssigned}
                        className="pointer-events-none data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                        tabIndex={-1}
                      />
                      <span className="capitalize">{displayName}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="border-t border-border/40">
            {node.children!.map((child) => (
              <RolePermissionMenuItem
                key={child.id || child.menuKey || child.code}
                node={child}
                selectedPermissionIds={selectedPermissionIds}
                onPermissionToggle={onPermissionToggle}
                onBatchPermissionChange={onBatchPermissionChange}
                depth={depth + 1}
                expansionState={expansionState}
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);

RolePermissionMenuItem.displayName = "RolePermissionMenuItem";

export default RolePermissionMenuItem;
