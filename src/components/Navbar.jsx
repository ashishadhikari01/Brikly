import React, { useState } from "react";
import { Button } from "../components/ui/Typography";
import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";

const Navbar = () => {
  const [isHamburgerClick, setIsHamburgerClick] = useState(false);

  return (
    <>
      <div className="w-full text-white">
        <nav className="flex justify-between h-20 items-center lg:hidden pr-7 pl-2">
          <div>
            <img
              src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Logo.svg"
              alt="brikly-logo"
            />
          </div>
          <div>
            {isHamburgerClick ? (
              <ImCross
                className="text-xl text-lime-300 transition duration-300 ease-in"
                onClick={() => setIsHamburgerClick(!isHamburgerClick)}
              />
            ) : (
              <GiHamburgerMenu
                className="text-3xl text-lime-300 transition duration-300 ease-in"
                onClick={() => setIsHamburgerClick(!isHamburgerClick)}
              />
            )}
          </div>
        </nav>

        {/* menu expand for small screen */}
        {isHamburgerClick ? (
          <div className="bg-emerald-950 flex flex-col w-full">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear pl-5 p-3
              ${isActive ? "text-lime-300 bg-[#FFFFFF4F]" : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear pl-5 p-3
              ${isActive ? "text-lime-300 bg-[#FFFFFF4F]" : ""}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear pl-5 p-3
              ${isActive ? "text-lime-300 bg-[#FFFFFF4F]" : ""}`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/project"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear pl-5 p-3
              ${isActive ? "text-lime-300 bg-[#FFFFFF4F]" : ""}`
              }
            >
              Project
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear pl-5 p-3
              ${isActive ? "text-lime-300 bg-[#FFFFFF4F]" : ""}`
              }
            >
              Contact
            </NavLink>
          </div>
        ) : (
          ""
        )}

        {/* for large srcreen */}
        <nav className="hidden lg:flex justify-between  items-center h-20 w-[80%] mx-auto">
          <div>
            <div>
              <img
                src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Logo.svg"
                alt="brikly-logo"
              />
            </div>
          </div>
          <div className="flex align-middle gap-x-7 text-xl items-center">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300
              ${isActive ? "text-lime-300" : ""}`
              }
            >
              Home
            </NavLink>
            {/* className={`hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear ${({isActive})=> isActive? "text-lime-300":""}`} */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear
              ${isActive ? "text-lime-300" : ""}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear
              ${isActive ? "text-lime-300" : ""}`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/project"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear
              ${isActive ? "text-lime-300" : ""}`
              }
            >
              Project
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `hover:text-lime-300 hover:underline hover:underline-offset-20 transition duration-300 linear
              ${isActive ? "text-lime-300" : ""}`
              }
            >
              Contact
            </NavLink>
            <div>
              <Button
                content="GET IN TOUCH"
                className="bg-lime-300 text-gray-700"
                to="/contact"
              />
              {/* <NavLink
                to="/contact"
                className="bg-lime-300 text-gray-700 font-medium px-6 py-3  rounded-3xl"
              >
                GET IN TOUCH
              </NavLink> */}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
