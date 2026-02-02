import React from "react";
import { Check, Hammer, Star, Shovel } from "lucide-react";

const HomeAboutUs = () => {
  return (
    <>
      <div className="mt-36 mb-36">
        <div className="w-[80%] sm:w-[90%] mx-auto flex flex-col sm:flex-row lg:flex-row gap-x-20">

          <div className="relative h-110 lg:h-132 sm:w-[60%] lg:w-[60%]">
            <div className="h-auto w-75 lg:w-[95%]">
              <img
                src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/About-Img-1.png"
                alt="brikly_construction_company_img"
                className="w-full h-full object-cover rounded-4xl"
              />
            </div>
            <div className="absolute -mt-15 -right-[10%] sm:-mt-25 sm:-right-7 lg:bottom-0 lg:right-0">
              <div className="h-auto w-50 sm:w-full lg:w-full">
                <img
                  src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/elementor/thumbs/About-Img-2-r8ju3n64ryxscq5glhrg9r0fv1hhjddu8ldtuerxfg.png"
                  className="w-full h-full object-cover rounded-4xl"
                />
              </div>
            </div>
          </div>
        
        
          <div className="w-full sm:mt-7 lg:w-[50%]">
            <p className="text-emerald-950 font-semibold">ABOUT US</p>
            <h1 className="text-3xl lg:text-6xl font-bold text-emerald-950 leading-tight">
              Trusted Local Construction Partner in Austin.
            </h1>
            <p className="mt-4 text-lg text-emerald-950/80 leading-normal">
              At Brikly, we’re proud to serve Austin with reliable, high-quality
              construction services. From custom homes to commercial builds, our
              local expertise ensures every project is done right. We build with
              integrity, craftsmanship, and a commitment to your vision.
            </p>

            <div className="mt-6">
              <div className="flex items-center gap-x-3">
                <Check className="text-white w-7 h-7 rounded-full bg-emerald-950" />
                <p className="text-xl text-gray-800">150+ Projects</p>
              </div>

              <div className="mt-3 flex items-center gap-x-3">
                <Check className="text-white w-7 h-7 rounded-full bg-emerald-950" />
                <p className="text-xl text-gray-800">
                  Licensed & ISO Certified
                </p>
              </div>

              <div className="mt-3 flex items-center gap-x-3">
                <Check className="text-white w-7 h-7 rounded-full bg-emerald-950" />
                <p className="text-xl text-gray-800">Experienced Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeAboutUs;
