// src/routes/router.jsx
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import About from "../pages/Home/About";
import Contact from "../pages/Home/Contact";

const router = createBrowserRouter([
  {
    path: "/", // Root path
    element: <MainLayout />, // Your RootLayout
    children: [
      // These are nested routes rendered inside <Outlet />
      {
        path: "/", // Default page
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
]);

export default router;
