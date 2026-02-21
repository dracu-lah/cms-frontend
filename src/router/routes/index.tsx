import { lazy } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { privateRoutes } from "./privateRoutes";
import { publicRoutes } from "./publicRoutes";
import RootLayout from "../RootLayout";
import routePath from "../routePath";
import useAuthStore from "@/store/useAuthStore";

const ErrorPage = lazy(() => import("@/pages/error-page"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));

// Auth Page Import
const LoginPage = lazy(() => import("@/pages/auth/login"));

const Routes = () => {
  const { accessToken } = useAuthStore();
  // Define routes accessible only to non-authenticated users
  const authRoutes = [
    {
      path: routePath.login,
      element: <LoginPage />,
    },
  ].map((route) => ({
    ...route,
    element: accessToken ? (
      <Navigate to={routePath.dashboard} />
    ) : (
      route.element
    ),
  }));
  // Combine and conditionally include routes based on authentication status
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        ...publicRoutes,
        ...authRoutes,
        ...privateRoutes,
        {
          path: "*",
          element: <NotFoundPage />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default Routes;
