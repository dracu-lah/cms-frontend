import RolesList from "./components/RolesList";
import { CreateRoleForm } from "./components/CreateRoleForm";
import { withPageAccess } from "@/hooks/usePagePermissions";
import menuKeys from "@/utils/constants/menuKeys";

const RoleManagementPage = () => {
  return (
    <div className="py-4 px-2 space-y-4 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Roles</h2>
          <p className="text-muted-foreground">
            Manage user roles and permissions.
          </p>
        </div>
        <CreateRoleForm />
      </div>
      <RolesList />
    </div>
  );
};

export default withPageAccess(RoleManagementPage, menuKeys.ROLES);
