import React from "react";
import { BiSolidQuoteLeft } from "react-icons/bi";
import { Check, Hammer, Star, Shovel } from "lucide-react";

const testimonials = [
  {
    rating: 5,
    title: "Residential Construction",
    des: "It turned our dream home into reality. The attention to detail and craftsmanship were truly outstanding.",
    user: "Martin Roberts",
    img: "https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Customer-1.png",
  },
  {
    rating: 3,
    title: "Commercial Project",
    des: "Professional, punctual, and reliable — Brikly delivered our office space on time and beyond expectations.",
    user: "Emily Blunt",
    img: "https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Customer-2.png",
  },
  {
    rating: 4,
    title: "Renovation",
    des: "From the first consultation to the final handover, Brikly made the process smooth and stress-free.",
    user: "Sarah Johnson",
    img: "https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Customer-3.png",
  },
];

const HomeTestimonials = () => {
  return (
    <>
      <div className="bg-gray-100 pt-24 pb-28">
        <p className="w-full text-center text-emerald-950 font-medium">
          TESTIMONIALS
        </p>
        <p className="w-full text-center text-emerald-950 text-3xl lg:text-6xl font-bold">
          What Our Clients say
        </p>

        <div className="mt-13 lg:mt-20 w-[90%] sm:w-[95%] lg:w-[80%] mx-auto flex flex-col sm:flex-row lg:flex-row gap-x-8 gap-y-8 sm:gap-x-5">
          {testimonials.map((item, index) => {
            return (
              <>
                <div
                  className="rounded-2xl w-full lg:w-190  lg:h-76 bg-white flex flex-wrap border border-white flex-col justify-center p-5 sm:p-3 
                 "
                >
                  <div className="flex justify-between items-center h-auto flex-wrap">
                    <p className="flex text-shadow-xl">
                      {Array.from(
                        { length: Math.ceil(item.rating) },
                        (item, index) => (
                          <Star className="text-yellow-600 fill-yellow-600" />
                        ),
                      )}
                    </p>
                    <BiSolidQuoteLeft className="sm:text-4xl text-5xl text-emerald-950" />
                  </div>
                  <p className="mt-1 text-2xl sm:text-xl font-medium text-emerald-950">
                    {item.title}
                  </p>
                  <p className="mt-3 text-emerald-950/90 sm:text-justify">{item.des}</p>
                  <div className="mt-4 flex items-center gap-x-2 flex-wrap">
                    <div className="w-15 h-15 rounded-full">
                      <img
                        src={item.img}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <p className="font-bold text-xl text-emerald-950">
                      {item.user}
                    </p>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HomeTestimonials;
