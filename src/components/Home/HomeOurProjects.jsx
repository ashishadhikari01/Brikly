import React from "react";
import {Button } from "../ui/Typography"


const projectImages = [
  {
    id: 1,
    link: "https://images.unsplash.com/photo-1614083511337-49069ad58b9f?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    orientation: "horizontal",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique beatae quas sint aliquid labore? Recusandae ab, quasi officiis voluptas cum repellendus. Eum natus consectetur voluptate blanditiis veniam aut voluptatem!",
  },
  {
    id: 2,
    link: "https://images.unsplash.com/photo-1768225953944-de033dad3b6b?q=80&w=2126&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imgOrientation: "vertical",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci maxime totam, dolorum labore recusandae veniam eveniet molestias et? Molestias nemo similique neque beatae dolorem ipsa alias, natus sapiente ratione consequatur?",
  },
  {
    id: 3,
    link: "https://images.unsplash.com/photo-1705701035523-f95f9d7d1c70?q=80&w=2018&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imgOrientation: "vertical",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique beatae quas sint aliquid labore? Recusandae ab, quasi officiis voluptas cum repellendus. Eum natus consectetur voluptate blanditiis veniam aut voluptatem!",
  },
  {
    id: 4,
    link: "https://images.unsplash.com/photo-1614083511337-49069ad58b9f?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imgOrientation: "horizontal",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique beatae quas sint aliquid labore? Recusandae ab, quasi officiis voluptas cum repellendus. Eum natus consectetur voluptate blanditiis veniam aut voluptatem!",
  },
];

const HomeOurProjects = () => {
  return (
    <>
      <div className="w-[80%] sm:w-[90%] lg:w-[80%] h-auto mx-auto mb-20">
        {/* text section */}
        <div className="h-50 flex flex-col sm:flex-row lg:flex-row gap-x-10">
          <div className="w-full lg:w-[60%]text-emerald-950 font-semibold h-full">
            <p>OUR PROJECTS</p>
            <p className="text-emerald-950 font-bold text-3xl lg:text-6xl leading-tight">
              Built to Last.<br></br> Designed to Inspire.
            </p>
          </div>

          <div className="lg:w-[40%] mt-3 sm:-mt-7 h-full flex flex-col justify-center">
            <p className="text-lg text-emerald-950/80">
              From high-end homes to modern office spaces, each Brikly project
              is a reflection of quality, detail, and dedication.
            </p>
            {/* <div className="mt-7 w-full border"> */}
            <Button
              content="VIEW ALL PROJECTS"
              className="mt-3 lg:mt-7 text-center font-semibold bg-lime-400 w-[80%] sm:w-[60%] lg:w-[70%]"
            />
            {/* </div> */}
          </div>
        </div>

        {/* image section */}
        <div className="mt-30 sm:mt-5 grid grid-cols-12 gap-6 lg:mt-12">
          {/* Row 1 */}
          <div className="col-span-12 sm:col-span-8 lg:col-span-8 bg-gray-200 h-55 sm:h-90 lg:h-110 rounded-3xl">
            <img
              src={projectImages[0].link}
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
          <div className="col-span-12 sm:col-span-4 lg:col-span-4 bg-gray-200 h-80 sm:h-90 lg:h-110 rounded-3xl">
            <img
              src={projectImages[1].link}
              className="w-full h-full object-fit rounded-3xl"
            />
          </div>

          {/* Row 2 */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-4 bg-gray-200 h-80 sm:h-90 lg:h-110 rounded-3xl">
            <img
              src={projectImages[2].link}
              className="w-full h-full object-fit rounded-3xl"
            />
          </div>
          <div className="col-span-12 sm:col-span-8 lg:col-span-8 bg-gray-200 h-55 sm:h-90 lg:h-110 rounded-3xl">
            <img
              src={projectImages[0].link}
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeOurProjects;
