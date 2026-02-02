import React from "react";
import HomeHero from "../components/Home/HomeHero";
import HomeHighlight from "../components/Home/HomeHighlight";
import HomeAboutUs from "../components/Home/HomeAboutUs";
import HomeWhatWeDo from "../components/Home/HomeWhatWeDo";
import HomeOurProjects from "../components/Home/HomeOurProjects";
import HomeBanner from "../components/Home/HomeBanner";
import HomeTestimonials from "../components/Home/HomeTestimonials";
import HomeProvenAndTrusted from "../components/Home/HomeProvenAndTrusted";
import HomeWhyBrikly from "../components/Home/HomeWhyBrikly";

const Home = () => {
  return (
    <>
      <HomeHero />
      <HomeHighlight />
      <HomeAboutUs />
      <HomeWhatWeDo />
      <HomeOurProjects />
      <HomeBanner />
      <HomeTestimonials />
      <HomeProvenAndTrusted />
    <HomeWhyBrikly /> 
    </>
  );
};

export default Home;
