import { withPageAccess } from "@/hooks/usePagePermissions";
import menuKeys from "@/utils/constants/menuKeys";

const DashboardPage = () => {
  return <div>Dashboard</div>;
};

export default withPageAccess(DashboardPage, menuKeys.DASHBOARD);
