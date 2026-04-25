import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Home from "../pages/Home/Home";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import CursorRadiant from "../components/CursorRadiant";
import Form from "../pages/Home/Form/form";
import ScrollToTop from "../components/ScrollToTop";
import PageLoader from "../components/PageLoader";

const MainLayout = () => {
  return (
    <div>
      <ScrollToTop />
      <PageLoader />
      <CursorRadiant />
      <TopBar />
      <Navbar />
      <Outlet>
        <Home></Home>
        <Form />
      </Outlet>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
