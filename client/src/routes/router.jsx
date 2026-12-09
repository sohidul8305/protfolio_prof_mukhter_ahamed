// src/routes/router.jsx
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";

import Contact from "../pages/Home/Contact";
import Videos from "../pages/Videos/videos";
import Gallery from "../pages/Gallery/gallery";
import Blogs from "../pages/Blogs/Blogs";
import Books from "../pages/Home/Books";
import Contacts from "../pages/Contacts/Contacts";
import Events from "../pages/events/Events";

import AdminLogin from "../admin/AdminLogin";
import AdminLayout from "../layout/AdminLayout";
import AdminDashboard from "../admin/AdminDashboard";
import AdminVideos from "../admin/AdminVideos";
import AdminGallery from "../admin/AdminGallery";
import AdminBlogs from "../admin/AdminBlogs";
import AdminEvents from "../admin/AdminEvents";
import About from "../pages/About/About";
import Form from "../pages/Home/Form/form";
import CounselingForm from "../pages/Home/Form/CounselingForm";
import AdminMeet from "../admin/AdminMeet";
import Counseling from "../pages/Home/Counseling/counseling";
import AdminCounseling from "../admin/AdminCounseling";
import AdminNewsletter from "../admin/AdminNewsLetter";
import AdminContact from "../admin/AdminContact";
import NotFound from "../components/NotFound";
import PersonalAssistant from "../components/PersonalAssistant";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "videos", element: <Videos /> },
      { path: "gallery", element: <Gallery /> },
      { path: "blogs", element: <Blogs /> },
      { path: "events", element: <Events /> },
      { path: "books", element: <Books /> },
      { path: "contact", element: <Contacts /> },
      { path: "meet/form", element: <Form /> },
      { path: "counselingform", element: <CounselingForm /> },
      { path: "personalassistant", element: <PersonalAssistant /> },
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
      { path: "meet", element: <AdminMeet /> },
      { path: "counseling", element: <AdminCounseling /> },
      { path: "newsletter", element: <AdminNewsletter /> },
      { path: "contact", element: <AdminContact /> },
    ],
  },
]);

export default router;
