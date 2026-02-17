import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <>
      <div
        className="pt-[10%] w-full h-screen bg-gray-100
       "
      >
        <div className="w-[80%] mx-auto lg:w-full flex flex-col items-center ">
          <p className="font-bold text-6xl sm:text-7xl lg:text-8xl">404</p>
          <p className="font-semibold text-2xl sm:text-4xl lg:text-4xl w-full sm:text-center">
            Sorry, the page not found
          </p>
          <p className="font-medium italic text-lg sm:text-2xl lg:text-2xl text-justify sm:text-center">
            The link you followed probably broken or the page has been removed
          </p>

          <button
            className="mt-3 w-30 p-2 rounded-xl cursor-pointer bg-gray-500 font-semibold"
            onClick={() => navigate(-1)}
          >
            GO BACK
          </button>
        </div>
      </div>     
    </>
  );
};

export default NotFound;
