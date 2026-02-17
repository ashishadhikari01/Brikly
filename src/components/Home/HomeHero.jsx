import React from "react";
import { Button } from "../ui/Typography";
const HomeHero = () => {
  return (
    <>
      <div className="relative w-full">
        <div className="h-screen">
          <img
            src="https://images.unsplash.com/photo-1471039497385-b6d6ba609f9c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="w-full h-full object-cover [clip-path:ellipse(100%_95%_at_50%_0%)] lg:[clip-path:ellipse(100%_100%_at_50%_0%)]"
          />
        </div>
        <div className="absolute inset-0 [clip-path:ellipse(100%_95%_at_50%_0%)] lg:[clip-path:ellipse(100%_100%_at_50%_0%)] bg-gradient-to-b from-teal-900 to-teal-900/60"></div>
        <div className="absolute top-[25%] left-[25%] sm:left-[35%] lg:left-[43%] text-white ">
          <h1 className="font-bold px-2 py-1 bg-gray-100/30 rounded-xl shadow-xl">
            25+ YEARS OF EXCELLENCE
          </h1>
        </div>

        <div className="absolute top-[33%] left-[10%] sm:left-[20%] lg:left-[32%] text-white">
          <p className="text-4xl sm:text-6xl lg:text-7xl font-bold text-center flex flex-col text-shadow-lg">
            Building Your<span>Dreams to Reality</span>
          </p>
        </div>

        <div className="absolute  top-[44%] lg:top-[55%] sm:top-[47%] sm:left-[15%] lg:left-[32%] text-white">
          <p className="w-[90%] mx-auto sm:w-full  text-lg sm:font-medium sm:text-xl lg:font-medium flex flex-col text-center text-shadow-lg">
            From custom homes to commercial spaces, Brikly delivers quality
            <span className="">
              Austin, Texas — on time, on budget, and built to last.
            </span>
          </p>
        </div>

        <div className="absolute top-[64%] lg:top-[68%]  -left-[15%] sm:top-[56%] sm:left-[3%] lg:left-[27%] text-white pl-30 flex flex-col gap-4 sm:flex-row lg:flex-row gap-x-7 max-w-full">
          <Button
            content="ENQUIRE NOW"
            className="bg-lime-300 text-gray-700 text-xl w-60 text-center"
            to="/contact"
          />
          <Button
            content="VIEW OUR WORK"
            className="bg-slate-300/30 text-white text-xl w-60 text-center border border-white"
            to="/project"
          />
        </div>
      </div>
    </>
  );
};

export default HomeHero;
