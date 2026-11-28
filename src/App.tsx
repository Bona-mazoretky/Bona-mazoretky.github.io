import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { RouteErrorBoundary } from "./components/RouteErrorBoundary";
import { HomePage } from "./pages/HomePage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      { index: true, Component: HomePage },
      {
        path: "o-klube",
        lazy: () => import("./pages/ClubPage").then((m) => ({ Component: m.ClubPage })),
      },
      {
        path: "uspechy",
        lazy: () =>
          import("./pages/AchievementsPage").then((m) => ({
            Component: m.AchievementsPage,
          })),
      },
      {
        path: "hra",
        lazy: () => import("./pages/GamePage").then((m) => ({ Component: m.GamePage })),
      },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
