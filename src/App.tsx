import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { ClubPage } from "./pages/ClubPage";
import { AchievementsPage } from "./pages/AchievementsPage";
import { GamePage } from "./pages/GamePage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "o-klube", Component: ClubPage },
      { path: "uspechy", Component: AchievementsPage },
      { path: "hra", Component: GamePage },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
