import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const HomeLayout = () => {
  return (
    <>
      {/* <div className="relative">
        <Navbar/>
        <div className="full">
          <Outlet />
        </div>
      </div> */}
      {/* <div className="relative">
        <Outlet />
        <div>
          <Navbar className="absolute top-0 left-00 z-50 w-full"/>
        </div>
      </div> */}
      <div className=" relative">
        {/* <div className=""> */}
          <Outlet />
          <Footer/>
        {/* </div> */}
        <div className="absolute w-full top-0 left-0">
          <Navbar />
        </div>
      </div>
    </>
  );
};

export default HomeLayout;
