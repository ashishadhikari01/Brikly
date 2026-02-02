import React from "react";

const HomeProvenAndTrusted = () => {
  return (
    <>
      <div className="mt-24 mb-24 w-[90%] lg:w-[80%] mx-auto flex flex-col sm:flex-row lg:flex-row gap-x-10 gap-y-15">
        <div className="sm:w-[50%] lg:w-[50%]">
          <p className="text-emerald-950 font-medium">PROVEN & TRUSTED</p>
          <p className="mt-3 font-bold text-4xl lg:text-6xl text-emerald-950">
            Backed by Results, Built on Relationships
          </p>
          <p className="mt-5 lg:mt-7 text-emerald-950">
            Brikly has become a name homeowners trust. Whether it’s new
            construction or custom renovation, you’re in good company when you
            build with Brikly. Our strong partnerships are a reflection of the
            confidence our clients place in us — project after project.
          </p>
          <div className="mt-7 text-emerald-950  font-semibold flex flex-col sm:flex-row lg:flex-row gap-x-7">
            <div className="">
              <p className="pb-5 w-full border-b border-gray-200 font-bold text-4xl lg:text-5xl">
                100+
              </p>
              <p className="mt-2 font-bold text-xl">Satisfied Clients</p>
              <p className="mt-1 text-gray-600/80 ">
                Over 100 projects built with trust and excellence.
              </p>
            </div>

            <div className="mt-5 sm:mt-0">
              <p className="pb-5 w-full border-b border-gray-200 font-bold text-4xl lg:text-5xl">
                100 Yrs.
              </p>
              <p className="mt-2 font-bold text-xl">Structural Warranty</p>
              <p className="mt-1 text-gray-600/80 text-justify">
                Structural coverage & quality you can count on.
              </p>
            </div>
          </div>
        </div>
        <div className="sm:w-[50%] lg:w-[50%] relative">
          <div className="w-full h-120 lg:h-160 rounded-3xl pl-3 lg:pl-10">
            <img
              src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Trust-Image.png"
              className="object-cover w-full h-full rounded-3xl"
            />
          </div>
          <div className="absolute bottom-5 sm:bottom-25 lg:bottom-11">
            <div className="w-36 h-20 sm:w-35 sm:h-25 lg:w-46 lg:h-30 bg-lime-300 flex items-center text-center rounded-2xl font-bold text-2xl text-emerald-950">
              <p>Long-Term Reliability</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeProvenAndTrusted;
