import React from "react";
import { MdTimer } from "react-icons/md";
import { PiCertificateBold } from "react-icons/pi";
import { BsBricks } from "react-icons/bs";

const highlight = [
  {
    id: 1,
    icon: <MdTimer className="text-3xl text-lime-400" />,
    title: "On Time",
    des: "We respect your time with planning and predictable project timelines.​",
  },
  {
    id: 2,
    icon: <PiCertificateBold className="text-3xl text-lime-400" />,
    title: "ISO Certified",
    des: "We respect your time with planning and predictable project timelines.​",
  },
  {
    id: 3,
    icon: <BsBricks className="text-3xl text-lime-400" />,
    title: "Quality Materials",
    des: "We use trusted brands and durable & materials suited for Texas conditions.​",
  },
];

const HomeHighlight = () => {
  return (
    <>
      <div className="relative -mt-30 sm:-mt-50 lg:-mt-24 mb-10 z-10">
        <div className="w-[80%] sm:w-[90%] lg:w-[80%] mx-auto h-auto lg:h-52 bg-white shadow-2xl rounded-xl flex flex-col sm:flex-row sm:p-4 p-2 lg:flex items-center gap-7 pl-7 pr-7">
          {highlight.map((item, index) => (
            <>
              <div className="">
                <div className="w-16 h-16 rounded-full p-3 bg-emerald-950 flex items-center justify-center">
                  {item.icon}
                </div>
                <h1 className="text-emerald-950 text-2xl font-bold">
                  {item.title}
                </h1>
                <p className="text-gray-700">{item.des}</p>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomeHighlight;
