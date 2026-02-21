import { Navigate, Outlet } from "react-router";
import useIdleLogout from "@/hooks/useIdleLogout";

import useAuthStore from "@/store/useAuthStore";
export const ProtectedRoute = () => {
  const { accessToken } = useAuthStore();

  useIdleLogout();

  if (!accessToken) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};
