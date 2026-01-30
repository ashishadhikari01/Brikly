import React from "react";

const Services = () => {
  return (
    <>
      <div className="relative">
        <div className="w-full h-screen">
          <img
            src="https://images.unsplash.com/photo-1523274158540-2aa98c15ec26?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="service_hero_img"
            className="w-full h-full object-cover [clip-path:ellipse(100%_100%_at_50%_0%)]"
          />
        </div>
        <div className="absolute inset-0 [clip-path:ellipse(100%_100%_at_50%_0%)] bg-gradient-to-br from-teal-900 to-teal-900/50"></div>
      </div>
    </>
  );
};

export default Services;
