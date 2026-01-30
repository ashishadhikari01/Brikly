import React from "react";
import { NavLink } from "react-router-dom";
import { Button } from "../components/ui/Typography";
import { MdFacebook } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationArrow } from "react-icons/fa";

const contactUs = [
  {
    icon: <FaPhone className="text-emerald-950" />,
    title: "Phone",
    titleData: "+088 (246) 642-27-10",
  },
  {
    icon: <MdEmail className="text-emerald-950" />,
    title: "Email",
    titleData: "info@brikly.com",
  },
  {
    icon: <FaLocationArrow className="text-emerald-950" />,
    title: "Location",
    titleData: "Chicago Heights, TX 60411",
  },
];
const date = new Date();
const year = date.getFullYear();
const Footer = () => {
  return (
    <>
      <div className="bg-gradient-to-b border  from-emerald-950 to-emerald-950/80 w-full h-190">
        <div className="w-[80%] mx-auto mt-16 h-60 bg-lime-300 rounded-2xl flex items-center gap-x-10">
          <div className="pl-[5%] w-[50%]">
            <p className="font-semibold text-lg text-emerald-950">
              READY TO START PROJECT?
            </p>
            <p className="font-bold text-4xl text-emerald-950">
              From Idea to Reality, Let's Begin
            </p>
          </div>

          <div className="pr-[5%] w-[50%]">
            <p className="text-lg">
              Your home should be more than a place to live — it should reflect
              your lifestyle, your values, and your dreams
            </p>
            <div className="mt-7">
              <Button
                content="LET'S TALK"
                className="bg-emerald-950 text-lime-400 w-36 text-center "
                to="/contact"
              />
            </div>
          </div>
        </div>

        {/* ---- */}
        <div className="mt-16 w-[80%] mx-auto grid grid-cols-4 gap-4 text-white">
          <div className="w-full ">
            <div className="w-30">
              <img
                src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Logo.svg"
                className="object-cover w-full h-full"
              />
            </div>
            <p className="mt-3 text-gray-300 font-semibold">
              At Brikly, we are dedicated to delivering exceptional construction
              services that stand the test of time.
            </p>
            <div className="mt-5 flex gap-x-3">
              <MdFacebook className="w-6 h-6 hover:text-lime-400" />
              <FaInstagram className="w-6 h-6 hover:text-lime-400" />
              <FaYoutube className="w-6 h-6 hover:text-lime-400" />
              <BsTwitterX className="w-6 h-6 hover:text-lime-400" />
            </div>
          </div>

          <div className="">
            <p className="font-bold text-2xl">Company</p>
            <div className="mt-3 flex flex-col gap-3">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                About
              </NavLink>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/project"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Projects
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Contact
              </NavLink>
            </div>
          </div>
          <div className="">
            <p className="font-bold text-2xl">Support</p>
            <div className="mt-3 flex flex-col gap-3">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Blog
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Careers
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
                }
              >
                Testimonials
              </NavLink>
            </div>
          </div>
          <div className="">
            <p className="font-bold text-2xl">contact us</p>
            <div className="mt-3 flex flex-col gap-4">
              {contactUs.map((item) => {
                return (
                  <>
                    <div className="flex gap-x-4 items-center">
                      <div className="w-10 h-10 rounded-full bg-lime-400 flex justify-center items-center">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-gray-300 font-semibold">
                          {item.titleData}
                        </p>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
        </div>

        {/* -------- */}
        <div className="mt-30 w-[80%] mx-auto border-t border-white flex justify-between">
          <p className="mt-2 text-gray-300 font-semibold">
            &#169;{year} copyright by Brikly
          </p>
          <div className="mt-2 flex gap-x-4">
            <NavLink
              to="/privacypolicy"
              className={({ isActive }) =>
                `text-gray-300 font-semibold ${isActive ? "text-lime-400" : ""}`
              }
            >
              Privacy Policy
            </NavLink>

            <NavLink
              to="/terms"
              className={({ isActive }) =>
                `text-gray-300 font-semibold ${isActive ? "text-red-400" : ""}`
              }
            >
              Terms & Condition
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
