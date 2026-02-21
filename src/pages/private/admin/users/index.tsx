import { withPageAccess } from "@/hooks/usePagePermissions";
import menuKeys from "@/utils/constants/menuKeys";

const UsersPage = () => {
  return (
    <div className="py-4 px-2 space-y-4 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">USERS</h2>
          <p className="text-muted-foreground">Manage workforce details.</p>
        </div>
      </div>
    </div>
  );
};

export default withPageAccess(UsersPage, menuKeys.USERS);
