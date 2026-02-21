import AccessDisabled from "@/components/AccessDisabled";
import { GetMyMenuAPI } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import {
  convertApiMenuTree,
  createMenuLookup,
  type MenuConfigItem,
} from "@/components/SideMenu/menuConfig";

export interface MenuConfigResult {
  tree: MenuConfigItem[];
  lookup: Map<string, MenuConfigItem>;
}

/**
 * Custom hook to fetch and manage menu configuration.
 * Automatically transforms the API response into a normalized internal format
 * and creates a lookup map for O(1) access.
 */
export const useMenuConfig = () => {
  return useQuery({
    queryKey: [GetMyMenuAPI.name],
    queryFn: () => GetMyMenuAPI(),
    staleTime: 5 * 60 * 1000,
    select: (response): MenuConfigResult => {
      const tree = convertApiMenuTree(response?.data);
      return {
        tree,
        lookup: createMenuLookup(tree),
      };
    },
  });
};

interface PagePermissionsResult {
  isLoading: boolean;
  error: Error | null;
  isEnabled: boolean;
  availablePermissions: string[];
  currentPermissions: string[];
}

/**
 * Custom hook to get permissions for a specific page.
 * Leverages the lookup map from useMenuConfig for efficiency.
 */
export const usePagePermissions = (pageKey: string): PagePermissionsResult => {
  const { data: menuConfig, isLoading, error } = useMenuConfig();

  if (isLoading || !menuConfig) {
    return {
      isLoading,
      error: null,
      isEnabled: false,
      availablePermissions: [],
      currentPermissions: [],
    };
  }

  if (error) {
    return {
      isLoading: false,
      error: error as Error,
      isEnabled: false,
      availablePermissions: [],
      currentPermissions: [],
    };
  }

  const menuItem = menuConfig.lookup.get(pageKey);

  // A page is considered enabled if it has at least one permission code assigned
  const isEnabled = (menuItem?.permissionCodes?.length ?? 0) > 0;

  return {
    isLoading: false,
    error: null,
    isEnabled: isEnabled ?? false,
    availablePermissions: menuItem?.availablePermissionCodes ?? [],
    currentPermissions: menuItem?.permissionCodes ?? [],
  };
};

const LoadingState = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="text-center">
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
        Loading...
      </h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Please wait while we check your access.
      </p>
    </div>
  </div>
);

const ErrorState = ({ error }: { error: Error | null }) => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="text-center">
      <h2 className="text-xl font-semibold text-red-700">Error</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        {error?.message || "An error occurred while checking permissions."}
      </p>
    </div>
  </div>
);

interface PageAccessWrapperProps {
  pageKey: string;
  children: React.ReactNode;
  NoAccessComponent?: React.ComponentType | null;
}

/**
 * Wrapper component to handle page-level access control.
 */
export const PageAccessWrapper = ({
  pageKey,
  children,
  NoAccessComponent,
}: PageAccessWrapperProps) => {
  const { isLoading, error, isEnabled } = usePagePermissions(pageKey);

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  if (!isEnabled) {
    return NoAccessComponent ? <NoAccessComponent /> : <AccessDisabled />;
  }

  return <>{children}</>;
};

/**
 * HOC to wrap components with page-level access control.
 */
export const withPageAccess = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
  pageKey: string,
  NoAccessComponent: React.ComponentType | null = null,
) => {
  return function WithPageAccessComponent(props: P) {
    return (
      <PageAccessWrapper
        pageKey={pageKey}
        NoAccessComponent={NoAccessComponent}
      >
        <WrappedComponent {...props} />
      </PageAccessWrapper>
    );
  };
};
