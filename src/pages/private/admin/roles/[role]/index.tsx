import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AlertCircle, Save, X, Loader2 } from "lucide-react";
import { AxiosError } from "axios";

import { Button } from "@/components/ui/button";
import PermissionsTab from "./components/PermissionsTab";
import menuKeys from "@/utils/constants/menuKeys";
import { withPageAccess } from "@/hooks/usePagePermissions";
import {
  GetRoleAPI,
  GetMenuForRoleAPI,
  UpdateRolePermissionsAPI,
} from "@/services/api";
import showErrorAlert from "@/utils/functions/showErrorAlert";
import {
  sortRoleTree,
  collectAssignedPermissionIds,
  mergeMenuWithPermissions,
} from "./utils/rolePermissionsUtils";
import { menuConfig } from "@/components/SideMenu/menuConfig/tree";

const UserRoleSettingsPage = () => {
  const { id } = useParams();
  const roleId = Number(id) || 0;
  const queryClient = useQueryClient();

  const { data: roleResponse } = useQuery({
    queryKey: ["role", roleId],
    queryFn: () => GetRoleAPI(roleId),
    enabled: !!roleId,
  });

  const {
    data: menuTreeResponse,
    isLoading: isLoadingTree,
    error: menuTreeError,
  } = useQuery({
    queryKey: [GetMenuForRoleAPI.name, roleId],
    queryFn: () => GetMenuForRoleAPI(roleId),
    enabled: !!roleId,
  });

  useEffect(() => {
    if (menuTreeResponse) {
      console.log("Menu Tree Response for Role:", menuTreeResponse);
    }
  }, [menuTreeResponse]);

  const mergedMenuTree = useMemo(
    () => mergeMenuWithPermissions(menuConfig, menuTreeResponse?.data),
    [menuTreeResponse?.data],
  );

  const sortedMenuTree = useMemo(
    () => sortRoleTree(mergedMenuTree),
    [mergedMenuTree],
  );

  const [selectedPermissionIds, setSelectedPermissionIds] = useState<
    Set<number>
  >(new Set());
  const [hasChanges, setHasChanges] = useState(false);
  const initialSyncRef = useRef(false);

  // Sync initial permissions from API
  useEffect(() => {
    if (sortedMenuTree.length > 0 && !initialSyncRef.current) {
      const assignedIds = collectAssignedPermissionIds(sortedMenuTree);
      setSelectedPermissionIds(new Set(assignedIds));
      initialSyncRef.current = true;
    }
  }, [sortedMenuTree]);

  const updateMutation = useMutation({
    mutationFn: (permissionIds: number[]) =>
      UpdateRolePermissionsAPI(roleId, { permissionIds }),
    onSuccess: () => {
      toast.success("Permissions updated successfully");
      setHasChanges(false);
      queryClient.invalidateQueries({
        queryKey: [GetMenuForRoleAPI.name, roleId],
      });
    },
    onError: (error: AxiosError) => {
      showErrorAlert(error.response?.data);
    },
  });

  const handlePermissionToggle = useCallback((permissionId: number) => {
    setSelectedPermissionIds((prev) => {
      const next = new Set(prev);
      if (next.has(permissionId)) next.delete(permissionId);
      else next.add(permissionId);
      return next;
    });
    setHasChanges(true);
  }, []);

  const handleBatchPermissionChange = useCallback(
    (permissionIds: number[], enabled: boolean) => {
      setSelectedPermissionIds((prev) => {
        const next = new Set(prev);
        permissionIds.forEach((pid) => {
          if (enabled) next.add(pid);
          else next.delete(pid);
        });
        return next;
      });
      setHasChanges(true);
    },
    [],
  );

  const handleCancel = useCallback(() => {
    if (menuTreeResponse?.data) {
      const assignedIds = collectAssignedPermissionIds(menuTreeResponse.data);
      setSelectedPermissionIds(new Set(assignedIds));
    }
    setHasChanges(false);
  }, [menuTreeResponse?.data]);

  const handleSave = useCallback(() => {
    updateMutation.mutate(Array.from(selectedPermissionIds));
  }, [selectedPermissionIds, updateMutation]);

  if (isLoadingTree) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center p-8 gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">
          Loading permission matrix...
        </p>
      </div>
    );
  }

  if (menuTreeError) {
    return (
      <div className="p-8 text-center text-destructive">
        <AlertCircle className="mx-auto h-12 w-12 mb-4" />
        <h3 className="text-lg font-semibold">Error Loading Permissions</h3>
        <p>
          Could not load permissions for this role. Please refresh the page.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Role Permissions:{" "}
          <span className="text-primary">
            {roleResponse?.data?.name ?? "Loading..."}
          </span>
        </h1>
        <p className="text-muted-foreground">
          Grant or revoke access to specific modules and operations for this
          role.
        </p>
      </div>

      <PermissionsTab
        menuTree={sortedMenuTree}
        selectedPermissionIds={selectedPermissionIds}
        onPermissionToggle={handlePermissionToggle}
        onBatchPermissionChange={handleBatchPermissionChange}
      />

      {hasChanges && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-8 border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 py-3 rounded-full shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            <span className="text-sm font-semibold">
              You have unsaved changes
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={handleCancel}
              variant="ghost"
              size="sm"
              className="h-8 rounded-full"
            >
              Discard
            </Button>
            <Button
              onClick={handleSave}
              size="sm"
              className="h-8 px-4 rounded-full shadow-lg"
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default withPageAccess(UserRoleSettingsPage, menuKeys.ROLES);
