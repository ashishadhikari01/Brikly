import React from "react";
import { Button } from "../ui/Typography";
const HomeBanner = () => {
  return (
    <>
      <div className="relative">
        <div className="h-50 w-full">
          <img
            src="https://images.unsplash.com/photo-1651666176094-2bef8442db12?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="banner_img"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-cyan-900/40"></div>
        <div className="absolute left-0 top-[8%] sm:top-[30%] lg:top-[30%] text-white w-full">
          <div className="flex flex-col sm:flex-row lg:flex-row items-center gap-y-1 sm:gap-x-20  lg:gap-x-50 w-[90%] sm:w-[80%] lg:w-[80%] mx-auto">
            <div className="w-full sm:w-[70%] lg:w-[60%]">
              <p className="text-xl lg:text-4xl font-bold">Let's Build Your Dream Home.</p>
              <p className="mt-2 lg:text-lg lg:font-medium">
                Whether it’s a new build, a remodel, or just an idea — we’re
                here to help bring it to life. Let’s talk and explore how Brikly
                can make it happen.
              </p>
            </div>
            {/* button */}
            <div className="w-full sm:w-[30%] lg:w-[20%]">
              <Button
                content="ENQUIRE NOW"
                className="bg-lime-300 text-emerald-900 flex justify-center  items-center sm:w-[95%] lg:w-[80%] w-[50%] h-10 lg:h-15"
                to="/contact"
              />
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default HomeBanner;
