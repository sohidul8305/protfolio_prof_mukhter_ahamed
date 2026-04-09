// src/routes/router.jsx
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import About from "../pages/Home/About";
import Contact from "../pages/Home/Contact";
import Videos from "../pages/Videos/videos";
import Gallery from "../pages/Gallery/gallery";
import Blogs from "../pages/Blogs/Blogs";

import Books from "../pages/Home/Books";
import Contacts from "../pages/Contacts/contacts";

import AdminLogin from "../admin/AdminLogin";
import AdminDashboard from "../admin/AdminDashboard";
import AdminVideos from "../admin/AdminVideos";
import AdminGallery from "../admin/AdminGallery";
import AdminBlogs from "../admin/AdminBlogs";
import AdminEvents from "../admin/AdminEvents";
import Events from "../pages/events/Events";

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
  {
    path: "admin",
    element: <AdminLogin />,
  },
  {
    path: "admin/dashboard",
    element: <AdminDashboard />,
  },
  {
    path: "admin/videos",
    element: <AdminVideos />,
  },
  {
    path: "admin/Gallery",
    element: <AdminGallery />,
  },
  {
    path: "admin/blog",
    element: <AdminBlogs />,
  },
  {
    path: "admin/blogs",
    element: <AdminBlogs />,
  },
  {
    path: "admin/events",
    element: <AdminEvents />,
  },
]);

export default router;
