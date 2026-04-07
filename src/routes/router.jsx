// src/routes/router.jsx
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import About from "../pages/Home/About";
import Contact from "../pages/Home/Contact";
import Videos from "../pages/Videos/videos";
import Gallery from "../pages/Gallery/gallery";
import Blogs from "../pages/Blogs/Blogs";
import Events from "../pages/events/events";
import Books from "../pages/Home/Books";
import Contacts from "../pages/Contacts/contacts";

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
        path: "videos",
        element: <Videos />,
      },
      {
        path: "gallery",
        element: <Gallery />,
      },
      {
        path: "Blogs",
        element: <Blogs />,
      },
      {
        path: "events",
        element: <Events />,
      },
      {
        path: "books",
        element: <Books />,
      },
      {
        path: "contact",
        element: <Contacts />,
      },
    ],
  },
]);

export default router;
