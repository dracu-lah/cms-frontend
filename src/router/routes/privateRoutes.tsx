import { lazy } from "react";
import { ProtectedRoute } from "../ProtectedRoute";
import routePath from "../routePath";

const HomePage = lazy(() => import("@/pages/private/dashboard"));
const ProfilePage = lazy(() => import("@/pages/private/profile"));

const EmployeesPage = lazy(() => import("@/pages/private/admin/users"));
const RolesPage = lazy(() => import("@/pages/private/admin/roles"));
const ManageRolePage = lazy(() => import("@/pages/private/admin/roles/[role]"));

// Private routes definition
export const privateRoutes = [
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      { index: true, element: <HomePage /> },
      { path: routePath.profile, element: <ProfilePage /> },

      { path: routePath.users, element: <EmployeesPage /> },
      {
        path: routePath.roles,
        children: [
          { index: true, element: <RolesPage /> },
          { path: ":id", element: <ManageRolePage /> },
        ],
      },
    ],
  },
];
