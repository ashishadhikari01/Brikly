import React from "react";

const About = () => {
  return (
    <>
      <div>
        <div className="relative">
          <div className="h-screen w-full">
            <img
              src="https://images.unsplash.com/photo-1481253127861-534498168948?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="about_hero_img"
              className="w-full h-full object-cover [clip-path:ellipse(100%_100%_at_50%_0%)]"
            />
          </div>
          {/* <div className="absolute inset-0 bg-teal-900/60 [clip-path:ellipse(100%_100%_at_60%_0%)]"></div> */}
          <div className="absolute inset-0 [clip-path:ellipse(100%_100%_at_50%_0%)] bg-gradient-to-bl from-teal-900 to-teal-900/40"></div>
        </div>
      </div>
    </>
  );
};

export default About;
