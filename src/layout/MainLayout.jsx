import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Home from "../pages/Home/Home";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import CursorRadiant from "../components/CursorRadiant";

const MainLayout = () => {
  return (
    <div>
      <CursorRadiant />
      <TopBar />
      <Navbar />
      <Outlet>
        <Home></Home>
      </Outlet>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
