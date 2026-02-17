import React from "react";

const Services = () => {
  return (
    <>
      <div className="relative w-full ">
        <div className="h-screen">
          <img
            src="https://images.unsplash.com/photo-1481253127861-534498168948?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="w-full h-full object-cover [clip-path:ellipse(100%_85%_at_50%_0%)] lg:[clip-path:ellipse(100%_85%_at_50%_0%)]"
          />
        </div>
        <div className="absolute inset-0 [clip-path:ellipse(100%_85%_at_50%_0%)] lg:[clip-path:ellipse(100%_85%_at_50%_0%)] bg-gradient-to-b from-teal-900 to-teal-900/60"></div>

        <div className="absolute top-[25%] w-full flex justify-center text-white">
          <h1 className="font-semibold sm:font-bold lg:font-bold p-1 py-2 text-center w-25 bg-gray-100/30 rounded-xl shadow-xl">
            SERVICES
          </h1>
        </div>

        <div className="absolute top-[33%] w-full flex justify-center text-white">
          <p className="text-4xl sm:text-6xl lg:text-7xl font-bold text-center flex flex-col text-shadow-lg">
            Our Construction Solutions
          </p>    
        </div>

        <div className="absolute  top-[43%] lg:top-[55%] sm:top-[47%] sm:left-[15%] lg:left-[32%] text-white">
          <p className="w-[90%] mx-auto sm:w-full  text-lg sm:font-medium sm:text-xl lg:font-medium flex flex-col text-center text-shadow-lg">
            At Brikly, we offer expert construction solutions tailored to fit your needs.
          </p>
        </div>
      </div>
    </>
  );
};

export default Services;
