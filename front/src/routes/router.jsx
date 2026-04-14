// src/routes/router.jsx
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";

import Contact from "../pages/Home/Contact";
import Videos from "../pages/Videos/videos";
import Gallery from "../pages/Gallery/gallery";
import Blogs from "../pages/Blogs/Blogs";
import Books from "../pages/Home/Books";
import Contacts from "../pages/Contacts/contacts";
import Events from "../pages/events/Events";

import AdminLogin from "../admin/AdminLogin";
import AdminLayout from "../layout/AdminLayout";
import AdminDashboard from "../admin/AdminDashboard";
import AdminVideos from "../admin/AdminVideos";
import AdminGallery from "../admin/AdminGallery";
import AdminBlogs from "../admin/AdminBlogs";
import AdminEvents from "../admin/AdminEvents";
import About from "../pages/About/About";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "videos", element: <Videos /> },
      { path: "gallery", element: <Gallery /> },
      { path: "blogs", element: <Blogs /> },
      { path: "events", element: <Events /> },
      { path: "books", element: <Books /> },
      { path: "contact", element: <Contacts /> },
    ],
  },

  // Admin login — no layout
  { path: "admin", element: <AdminLogin /> },

  // Admin pages — all wrapped in AdminLayout
  {
    path: "admin",
    element: <AdminLayout />,
    children: [
      { path: "dashboard", element: <AdminDashboard /> },
      { path: "videos", element: <AdminVideos /> },
      { path: "gallery", element: <AdminGallery /> },
      { path: "blogs", element: <AdminBlogs /> },
      { path: "events", element: <AdminEvents /> },
    ],
  },
]);

export default router;
