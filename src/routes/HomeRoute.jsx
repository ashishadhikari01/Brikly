import React from "react";
import { Routes, Route } from "react-router-dom";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import Services from "../pages/Services";
import About from "../pages/About"
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";
import NotFound from "../components/NotFound";
const HomeRoute = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="project" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="*" element={<NotFound />} /> 
      </Routes>
    </>
  );
};

export default HomeRoute;
