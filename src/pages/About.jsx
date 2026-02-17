import React from "react";
import { FiTarget } from "react-icons/fi";
import { FiFlag } from "react-icons/fi";
import { FaHandHoldingHeart } from "react-icons/fa";

const highlight = [
  {
    title: "PROJECTS",
    data: "100",
    des: "Completed over 100 residential and commercial projects across Central Texas with unmatched precision and professionalism.",
  },
  {
    img: "https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/About-Img-1-1.png",
  },
  {
    title: "HAPPY CLIENTS",
    data: "80",
    des: "We’ve earned the trust of over 80 homeowners and businesses through honest work, clear communication, and quality builds.",
  },
  {
    img: "https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/About-Img.png",
  },
  {
    title: "COMMITMENT",
    data: "110",
    des: "We go above and beyond — with 110% dedication to your project, your goals, and your satisfaction from day one.",
  },
  {
    img: "https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/About-Img-3.png",
  },
];

const VMV = [
  {
    icon: <FiTarget className="text-lime-300  text-3xl font-semibold" />,
    title: "Our Vision",
    des: "We aim to create lasting spaces that strengthen communities and inspire confidence — built with care and purpose.",
  },
  {
    icon: <FiFlag className="text-lime-300 text-3xl" />,
    title: "Our Mission",
    des: "We make construction simple and dependable through clear communication, skilled craftsmanship, and client-first service.",
  },
  {
    icon: <FaHandHoldingHeart className="text-lime-300 text-3xl" />,
    title: "Our Values",
    des: "We build with integrity, treat every project like our own, and prioritize quality over shortcuts. We’re committed to doing it right.",
  },
];
const About = () => {
  return (
    <>
      <div className="relative w-full">
        <div className="h-screen">
          <img
            src="https://images.unsplash.com/photo-1481253127861-534498168948?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="w-full h-full object-cover [clip-path:ellipse(100%_88%_at_50%_0%)] lg:[clip-path:ellipse(100%_88%_at_50%_0%)]"
          />
        </div>
        <div className="absolute inset-0 [clip-path:ellipse(100%_88%_at_50%_0%)] lg:[clip-path:ellipse(100%_88%_at_50%_0%)] bg-gradient-to-b from-teal-900 to-teal-900/60"></div>

        <div className="absolute top-[25%] w-full flex justify-center text-white">
          <h1 className="font-semibold sm:font-bold lg:font-bold p-1 py-2 text-center w-25 bg-gray-100/30 rounded-xl shadow-xl">
            ABOUT
          </h1>
        </div>

        <div className="absolute top-[33%] w-full  flex justify-center text-white">
          <p className="text-4xl sm:text-6xl lg:text-7xl font-bold text-center flex flex-col text-shadow-lg">
            Building With Purpose,<span>Backed by Trust</span>
          </p>
        </div>

        <div className="absolute top-[52%] sm:top-[46%] lg:top-[56%] w-full flex justify-center text-white">
          <p className="w-[90%] mx-auto sm:w-full  text-lg sm:font-medium sm:text-xl lg:font-medium flex flex-col text-center text-shadow-lg">
            At Brikly, we don’t just build spaces — we build lasting
            relationships.
          </p>
        </div>
      </div>
      {/* ----------------- */}
      <div>
        <div className="mb-20 w-full ">
          <div className="w-[80%] mx-auto flex">
            <p className="w-[50%] text-5xl font-bold text-emerald-950 leading-normal">
              Built in Austin. Trusted Across Central Texas.
            </p>
            <p className="w-[50%] text-lg text-gray-900/90">
              At Brikly, we believe construction is more than just concrete and
              steel — it’s about building trust, understanding your vision, and
              creating spaces that last for generations. Based in the heart of
              Austin, we’ve been delivering high-quality residential and
              commercial construction services across Central Texas with pride,
              precision, and purpose.
            </p>
          </div>
        </div>
      </div>
      {/* -------------- */}
      <div className="w-full mb-40">
        <div className="w-[80%] mx-auto grid grid-cols-3 gap-0">
          {/* row 1 col-1 */}
          <div className="h-110 bg-emerald-950 flex flex-col justify-between ">
            <div className="w-[80%] mx-auto">
              <p className="mt-7 text-lime-300 font-semibold">
                {highlight[0].title}
              </p>
            </div>

            <div className="w-[80%] mx-auto mb-9">
              <p className="text-lime-300 text-4xl font-bold">
                {highlight[0].data}+
              </p>
              <p className="text-white fo">{highlight[0].des}</p>
            </div>
          </div>
          {/*  */}
          <div className="">
            <div className="h-110">
              <img
                src={highlight[1].img}
                className="w-full h-full object-cover"
              />{" "}
            </div>
          </div>
          {/*  */}
          <div className="h-110 bg-emerald-950 flex flex-col justify-between">
            <div className="w-[80%] mx-auto">
              <p className="mt-7 text-lime-300 font-semibold">
                {highlight[2].title}
              </p>
            </div>

            <div className="w-[80%] mx-auto mb-9">
              <p className="text-lime-300 text-4xl font-bold">
                {highlight[2].data}+
              </p>
              <p className="text-white fo">{highlight[2].des}</p>
            </div>
          </div>
          {/*  */}
          <div>
            <div className="h-110">
              <img
                src={highlight[3].img}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/*  */}
          <div className="h-110 bg-lime-500 text-emerald-950 flex flex-col justify-between">
            <div className="w-[80%] mx-auto">
              <p className="mt-7  font-semibold">{highlight[4].title}</p>
            </div>

            <div className="w-[80%] mx-auto mb-9">
              <p className=" text-4xl font-bold">{highlight[4].data}+</p>
              <p className="text-emerald-950">{highlight[4].des}</p>
            </div>
          </div>
          {/*  */}
          <div>
            <div className="110">
              <img
                src={highlight[5].img}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          {/*  */}
        </div>
      </div>

      {/*  */}
      <div className="pt-20 bg-gray-100 border border-red-500">
        <div className="flex flex-col items-center">
          <p className="text-emerald-950 font-bold">IMPACTFUL</p>
          <p className="text-emerald-950 text-5xl font-bold">
            Vision, Mission & Values
          </p>
        </div>
        <div className="w-[80%] mx-auto flex gap-x-7">
          {VMV.map((item, index) => {
            return (
              <>
                <div className="border pt-10 mx-auto bg-white w-100 h-80 flex flex-col items-center">
                  <div className="w-15 h-15 rounded-full bg-emerald-950 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="font-bold ">{item.title}</div>
                  <div>{item.des}</div>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default About;
