import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronsDown, ChevronsUp } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import RolePermissionMenuItem from "./components/MenuItem";
import type { MenuItemNode } from "@/services/types";
import { useState, useMemo, memo } from "react";
import { useSearchParams } from "react-router";

interface PermissionsTabProps {
  menuTree: MenuItemNode[];
  selectedPermissionIds: Set<number>;
  onPermissionToggle: (permissionId: number) => void;
  onBatchPermissionChange: (ids: number[], enabled: boolean) => void;
}

const PermissionsTab = memo(
  ({
    menuTree,
    selectedPermissionIds,
    onPermissionToggle,
    onBatchPermissionChange,
  }: PermissionsTabProps) => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("filter")?.toLowerCase() ?? "";
    const [isAllExpanded, setIsAllExpanded] = useState(true);

    const filteredTree = useMemo(() => {
      if (!searchQuery.trim()) return menuTree;

      const filterNodes = (nodes: MenuItemNode[]): MenuItemNode[] => {
        return nodes.reduce<MenuItemNode[]>((acc, node) => {
          const label = (
            node.label ??
            node.menuKey ??
            node.code ??
            ""
          ).toLowerCase();
          const matches = label.includes(searchQuery);

          const filteredChildren = node.children?.length
            ? filterNodes(node.children)
            : undefined;
          const hasMatchingChildren = !!filteredChildren?.length;

          if (matches || hasMatchingChildren) {
            acc.push({
              ...node,
              children: filteredChildren,
            });
          }
          return acc;
        }, []);
      };

      return filterNodes(menuTree);
    }, [menuTree, searchQuery]);

    return (
      <Card className="mb-16 border-0 shadow-md sm:border">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <CardTitle className="text-xl">Permissions</CardTitle>
              <CardDescription className="mt-1">
                Configure access levels for each menu and functionality.
              </CardDescription>
            </div>
            <div className="flex w-full flex-col-reverse gap-3 sm:flex-row sm:items-center xl:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAllExpanded(!isAllExpanded)}
              >
                {isAllExpanded ? (
                  <>
                    <ChevronsUp className="mr-2 h-4 w-4" /> Collapse All
                  </>
                ) : (
                  <>
                    <ChevronsDown className="mr-2 h-4 w-4" /> Expand All
                  </>
                )}
              </Button>
              <SearchBar
                placeholder="Filter permissions..."
                className="w-full sm:w-72"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y border-t">
            {filteredTree.length > 0 ? (
              filteredTree.map((node) => (
                <RolePermissionMenuItem
                  key={node.id || node.menuKey || node.code}
                  node={node}
                  selectedPermissionIds={selectedPermissionIds}
                  onPermissionToggle={onPermissionToggle}
                  onBatchPermissionChange={onBatchPermissionChange}
                  expansionState={
                    searchQuery
                      ? "expanded"
                      : isAllExpanded
                        ? "expanded"
                        : "collapsed"
                  }
                />
              ))
            ) : (
              <div className="p-12 text-center text-muted-foreground">
                No results found for &quot;{searchQuery}&quot;
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  },
);

PermissionsTab.displayName = "PermissionsTab";

export default PermissionsTab;
