import { createBrowserRouter, RouterProvider } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { RouteErrorBoundary } from "./components/RouteErrorBoundary";
import { HomePage } from "./pages/HomePage";
import {
  loadAchievementsPage,
  loadClubPage,
  loadGamePage,
} from "./utils/routePreload";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      { index: true, Component: HomePage },
      {
        path: "o-klube",
        lazy: () => loadClubPage().then((m) => ({ Component: m.ClubPage })),
      },
      {
        path: "uspechy",
        lazy: () =>
          loadAchievementsPage().then((m) => ({
            Component: m.AchievementsPage,
          })),
      },
      {
        path: "hra",
        lazy: () => loadGamePage().then((m) => ({ Component: m.GamePage })),
      },
      {
        path: "*",
        loader: () => {
          throw new Response("Not Found", { status: 404 });
        },
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
