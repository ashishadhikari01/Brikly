import React from "react";
import { FaUsers } from "react-icons/fa";
import { PiShovelFill } from "react-icons/pi";
import { TbBuildingSkyscraper } from "react-icons/tb";
import { MdOutlineEngineering } from "react-icons/md";

const whatMakesUsApart = [
  {
    icon: <PiShovelFill />,
    title: "Local Knowledge",
    des: "Deep understanding of Austin’s codes, climate, and construction standards.",
  },
  {
    icon: <MdOutlineEngineering />,
    title: "Pro Team",
    des: "Skilled, certified builders and project managers committed to quality.",
  },
  {
    icon: <TbBuildingSkyscraper />,
    title: "Smart Designs",
    des: "Modern layouts and features built for comfort, function, and flow.",
  },
  {
    icon: <FaUsers />,
    title: "Client Focus",
    des: "Responsive service and communication — your satisfaction is our priority.",
  },
];

const HomeWhyBrikly = () => {
  return (
    <>
      <div className="pt-26 pb-26 w-full mx-auto bg-gray-100">
        <div className="w-[90%] lg:w-[80%] mx-auto flex flex-col lg:flex-row gap-x-24">
          <div className="lg:w-[40%]">
            <p className="font-medium">WHY BRIKLY</p>
            <p className="text-emerald-950 text-3xl lg:text-6xl font-bold">
              What Sets Us Apart?
            </p>
            <p className="mt-3 lg:mt-6 text-emerald-950/80">
              We’re more than just builders — we’re your trusted local partner.
              From smart design to solid delivery, every detail is handled with
              care, precision, and pride.
            </p>
          </div>

          <div className="mt-10 sm:w-full lg:w-[60%] flex gap-6 flex-wrap">
            {whatMakesUsApart.map((item, index) => {
              return (
                <>
                  <div className="sm:w-82 lg:w-65 h-auto rounded-3xl bg-white shadow-[0_0_1px_0px_#FFFFFF] pt-6 lg:pt-12 pl-8 pb-7 flex flex-col">
                    <div className="w-15 h-15 rounded-full flex items-center justify-center text-lime-400 text-4xl bg-emerald-950">
                      {item.icon}
                    </div>
                    <p className="mt-2 text-emerald-950 text-2xl font-semibold">
                      {item.title}
                    </p>
                    <p className="mt-1 text-gray-500">{item.des}</p>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeWhyBrikly;
