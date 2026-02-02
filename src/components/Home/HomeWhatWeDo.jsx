import React from "react";
import {Link} from "react-router-dom"
import { MdConstruction } from "react-icons/md";
import { TbBuildingSkyscraper } from "react-icons/tb";
import { IoHammerOutline } from "react-icons/io5";

const whatWeDo = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: <MdConstruction />,
    title: "Residential Construction",
    des: "Custom-built homes designed with care, quality, and Austin’s unique character in mind.",
    ctaButton: "ENQUIRE NOW",
    to: "/contact",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1565777078232-a10610205e8b?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: <TbBuildingSkyscraper />,
    title: "Commercial Buildings",
    des: "Smart, scalable commercial spaces that support growth and reflect your business values.",
    ctaButton: "ENQUIRE NOW",
    to: "/contact",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: <IoHammerOutline />,
    title: "Renovation & Remodeling",
    des: "Transform existing spaces with modern upgrades, improved function, and fresh appeal.",
    ctaButton: "ENQUIRE NOW",
    to: "/contact",
  },
];

const HomeWhatWeDo = () => {
  return (
    <>
      <div className="mb-32 pt-24 pb-24  bg-gray-100">
        <div className="flex flex-col items-center">
          <p className="text-lg font-semibold text-emerald-950/90">
            WHAT WE DO
          </p>
          <p className="text-3xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 mt-3">
            Our Full-Spectrum
          </p>
          <p className="text-3xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 pt-1">
            Construction Services
          </p>
        </div>
        <div className="w-[90%] sm:w-[80%] lg:w-[80%] mx-auto flex flex-col lg:flex-row gap-10 pt-10 lg:pt-20">
          {whatWeDo.map((card, index) => (
            <>
              <div className="w-full lg:w-95 h-auto">
                <div className="h-90 w-full">
                  <img
                    src={card.img}
                    className="w-full h-full object-cover rounded-3xl [clip-path:ellipse(100%_100%_at_50%_0%)]"
                  />
                </div>
                <div className=" h-75 sm:h-70 lg:h-87  w-[90%] mx-auto flex flex-col items-center bg-white rounded-3xl relative z-10 -mt-25">
                  <div className="pt-12 text-5xl text-emerald-950/80">
                    {card.icon}
                  </div>
                  <p className="text-emerald-950 font-semibold text-2xl lg:text-4xl text-center">
                    {card.title}
                  </p>
                  <p className="pt-3 text-emerald-950/80 w-[90%] mx-auto text-lg text-center">
                    {card.des}
                  </p>
                  <Link
                    className="pt-2 font-semibold underline text-emerald-950"
                    to={card.to}
                  >
                    {card.ctaButton}
                  </Link>
                </div>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomeWhatWeDo;
