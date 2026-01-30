import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer"
import { Check, Hammer, Star, Shovel } from "lucide-react";
import { Button } from "../components/ui/Typography";
import { MdTimer } from "react-icons/md";
import { PiCertificateBold } from "react-icons/pi";
import { GiSBrick } from "react-icons/gi";
import { IconBase } from "react-icons";
import { BsBricks } from "react-icons/bs";
import { MdConstruction } from "react-icons/md";
import { TbBuildingSkyscraper } from "react-icons/tb";
import { IoHammerOutline } from "react-icons/io5";
import { BiSolidQuoteLeft } from "react-icons/bi";
import { MdOutlineEngineering } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { PiShovelFill } from "react-icons/pi";

const highlight = [
  {
    id: 1,
    icon: <MdTimer className="text-3xl text-white" />,
    title: "On Time",
    des: "We respect your time with planning and predictable project timelines.​",
  },
  {
    id: 2,
    icon: <PiCertificateBold className="text-3xl text-white" />,
    title: "ISO Certified",
    des: "We respect your time with planning and predictable project timelines.​",
  },
  {
    id: 3,
    icon: <BsBricks className="text-3xl text-white" />,
    title: "Quality Materials",
    des: "We use trusted brands and durable & materials suited for Texas conditions.​",
  },
];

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

const projectImages = [
  {
    id: 1,
    link: "https://images.unsplash.com/photo-1614083511337-49069ad58b9f?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    orientation: "horizontal",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique beatae quas sint aliquid labore? Recusandae ab, quasi officiis voluptas cum repellendus. Eum natus consectetur voluptate blanditiis veniam aut voluptatem!",
  },
  {
    id: 2,
    link: "https://images.unsplash.com/photo-1768225953944-de033dad3b6b?q=80&w=2126&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imgOrientation: "vertical",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci maxime totam, dolorum labore recusandae veniam eveniet molestias et? Molestias nemo similique neque beatae dolorem ipsa alias, natus sapiente ratione consequatur?",
  },
  {
    id: 3,
    link: "https://images.unsplash.com/photo-1705701035523-f95f9d7d1c70?q=80&w=2018&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imgOrientation: "vertical",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique beatae quas sint aliquid labore? Recusandae ab, quasi officiis voluptas cum repellendus. Eum natus consectetur voluptate blanditiis veniam aut voluptatem!",
  },
  {
    id: 4,
    link: "https://images.unsplash.com/photo-1614083511337-49069ad58b9f?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imgOrientation: "horizontal",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique beatae quas sint aliquid labore? Recusandae ab, quasi officiis voluptas cum repellendus. Eum natus consectetur voluptate blanditiis veniam aut voluptatem!",
  },
];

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

const whatMakesUsApart = [
  {
    icon: <PiShovelFill />,
    title: "Local Knowledge",
    des: "Deep understanding of Austin’s codes, climate, and construction standards.",
  },
  {
    icon: <MdOutlineEngineering />,
    title: "Pro Team",
    des: "Skilled, certified builders and project managers committed to quality.",
  },
  {
    icon: <TbBuildingSkyscraper />,
    title: "Smart Designs",
    des: "Modern layouts and features built for comfort, function, and flow.",
  },
  {
    icon: <FaUsers />,
    title: "Client Focus",
    des: "Responsive service and communication — your satisfaction is our priority.",
  },
];

const Home = () => {
  return (
    <>
      {/* ----------------------hero section--------------------------------- */}
      <div className="relative w-full">
        <div className="h-screen">
          <img
            src="https://images.unsplash.com/photo-1471039497385-b6d6ba609f9c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="w-full h-full object-cover [clip-path:ellipse(100%_100%_at_50%_0%)]"
          />
        </div>
        <div className="absolute inset-0 [clip-path:ellipse(100%_100%_at_50%_0%)] bg-gradient-to-b from-teal-900 to-teal-900/60"></div>
        <div className="absolute top-[20%] left-[40%] text-white ">
          <h1 className="font-bold px-2 py-1 bg-gray-100/30 rounded-xl shadow-xl">
            25+ YEARS OF EXCELLENCE
          </h1>
        </div>

        <div className="absolute top-[28%] left-[25%] text-white">
          <p className="lg:text-8xl font-bold text-center flex flex-col text-shadow-lg">
            Building Your<span>Dreams to Reality</span>
          </p>
        </div>

        <div className="absolute top-[56%] left-[25%] text-white ">
          <p className="text-lg font-medium flex flex-col text-center text-shadow-lg">
            From custom homes to commercial spaces, Brikly delivers quality
            construction solutions across
            <span>Austin, Texas — on time, on budget, and built to last.</span>
          </p>
        </div>

        <div className="absolute top-[67%] left-[25%] text-white pl-30  lg:flex gap-x-7 max-w-full">
          <Button
            content="ENQUIRE NOW"
            className="bg-lime-300 text-gray-700 text-xl"
            to="/contact"
          />
          <Button
            content="VIEW OUR WORK"
            className="bg-slate-300/30 text-white text-xl border border-white"
            to="/project"
          />
        </div>

      </div>

      <div className="relative -mt-24 mb-10 z-10">
        <div className="w-[80%] mx-auto h-52 bg-white shadow-2xl rounded-xl flex items-center gap-x-7 pl-7 pr-7">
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

      {/*  */}

      <div className="mt-36 mb-36">
        <div className="w-[80%] mx-auto flex gap-x-28">

          <div className="relative h-132 w-[60%]">
            <div className="h-auto w-[95%]">
              <img
                src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/About-Img-1.png"
                alt="brikly_construction_company_img"
                className="w-full h-full object-cover rounded-4xl"
              />
            </div>
            <div className="absolute bottom-0 right-0">
              <div className="h-auto w-full">
                <img
                  src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/elementor/thumbs/About-Img-2-r8ju3n64ryxscq5glhrg9r0fv1hhjddu8ldtuerxfg.png"
                  className="w-full h-full object-cover rounded-4xl"
                />
              </div>
            </div>
          </div>
        
        
          <div className="w-[50%]">
            <p className="text-emerald-950 font-semibold">ABOUT US</p>
            <h1 className="text-6xl font-bold text-emerald-950 leading-tight">
              Trusted Local Construction Partner in Austin.
            </h1>
            <p className="mt-4 text-lg text-emerald-950/80 leading-normal">
              At Brikly, we’re proud to serve Austin with reliable, high-quality
              construction services. From custom homes to commercial builds, our
              local expertise ensures every project is done right. We build with
              integrity, craftsmanship, and a commitment to your vision.
            </p>

            <div className="mt-6">
              <div className="flex items-center gap-x-3">
                <Check className="text-white w-7 h-7 rounded-full bg-emerald-950" />
                <p className="text-xl text-gray-800">150+ Projects</p>
              </div>

              <div className="mt-3 flex items-center gap-x-3">
                <Check className="text-white w-7 h-7 rounded-full bg-emerald-950" />
                <p className="text-xl text-gray-800">
                  Licensed & ISO Certified
                </p>
              </div>

              <div className="mt-3 flex items-center gap-x-3">
                <Check className="text-white w-7 h-7 rounded-full bg-emerald-950" />
                <p className="text-xl text-gray-800">Experienced Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* what we do */}
      <div className="mb-32 pt-24 pb-24  bg-gray-100">
        {/* what we do text */}
        <div className="flex flex-col items-center">
          <p className="text-lg font-semibold text-emerald-950/90">
            WHAT WE DO
          </p>
          <p className="text-6xl font-bold text-emerald-950 mt-3">
            Our Full-Spectrum
          </p>
          <p className="text-6xl font-bold text-emerald-950 pt-1">
            Construction Services
          </p>
        </div>
        {/* images */}
        <div className="w-[80%] mx-auto flex gap-x-10 pt-20">
          {whatWeDo.map((card, index) => (
            <>
              <div className="w-95 h-auto">
                <div className="h-90 w-full">
                  <img
                    src={card.img}
                    className="w-full h-full object-cover rounded-3xl [clip-path:ellipse(100%_100%_at_50%_0%)]"
                  />
                </div>
                <div className="h-87 w-[90%] mx-auto flex flex-col items-center bg-white rounded-3xl relative z-10 -mt-25">
                  <div className="pt-12 text-5xl text-emerald-950/80">
                    {card.icon}
                  </div>
                  <p className="text-emerald-950 font-semibold text-4xl text-center">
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

      {/* -----------------our projects----------------------- */}

      <div className="w-[80%] h-auto mx-auto mb-20">
        {/* text section */}
        <div className="h-50 flex gap-x-10">
          <div className="text-emerald-950 font-semibold w-[60%] h-full">
            <p>OUR PROJECTS</p>
            <p className="text-emerald-950 font-bold text-6xl leading-tight">
              Built to Last.<br></br> Designed to Inspire.
            </p>
          </div>

          <div className="w-[40%] h-full flex flex-col justify-center">
            <p className="text-lg text-emerald-950/80">
              From high-end homes to modern office spaces, each Brikly project
              is a reflection of quality, detail, and dedication.
            </p>
            {/* <div className="mt-7 w-full border"> */}
            <Button
              content="VIEW ALL PROJECTS"
              className="mt-7 text-center font-semibold bg-lime-400 w-[50%]"
            />
            {/* </div> */}
          </div>
        </div>

        {/* image section */}
        <div className="grid grid-cols-12 gap-6 mt-12">
          {/* Row 1 */}
          <div className="col-span-8 bg-gray-200 h-110 rounded-3xl">
            <img
              src={projectImages[0].link}
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
          <div className="col-span-4 bg-gray-200 h-110 rounded-3xl">
            <img
              src={projectImages[1].link}
              className="w-full h-full object-fit rounded-3xl"
            />
          </div>

          {/* Row 2 */}
          <div className="col-span-4 bg-gray-200 h-110 rounded-3xl">
            <img
              src={projectImages[2].link}
              className="w-full h-full object-fit rounded-3xl"
            />
          </div>
          <div className="col-span-8 bg-gray-200 h-110 rounded-3xl">
            <img
              src={projectImages[0].link}
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>

      {/* lets build your dream home */}
      <div className="relative h-70 bg-gray-50 border-red-500">
        <img
          src="https://images.unsplash.com/photo-1651666176094-2bef8442db12?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="w-full h-full object-cover"
        />
        <div className="absolute left-[10%] top-[30%] z-20  flex items-center gap-x-90">
          <div className="w-[50%]">
            <p className="text-white font-bold text-5xl text-shadow-lg">
              Let’s Build Your Dream Home.
            </p>
            <p className="mt-3 text-white font-medium text-lg text-shadow-lg">
              Whether it’s a new build, a remodel, or just an idea — we’re here
              to help bring it to life. Let’s talk and explore how Brikly can
              make it happen.
            </p>
          </div>
          <div className="">
            <Button
              content="ENQUIRE NOW"
              className="bg-lime-500 shadow-2xl"
              to="/contact"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-cyan-900/40 z-10"></div>
        <div className=""></div>
      </div>

      {/* ---------------------------what our client says------------------------------ */}
      <div className="bg-gray-50 pt-24 pb-28">
        <p className="w-full text-center text-emerald-950 font-medium">
          TESTIMONIALS
        </p>
        <p className="w-full text-center text-emerald-950 text-6xl font-semibold">
          What Our Clients say
        </p>

        <div className="mt-20 w-[80%] mx-auto flex gap-x-8">
          {testimonials.map((item, index) => {
            return (
              <>
                <div
                  className="rounded-xl w-190  h-76 bg-white flex flex-wrap border flex-col justify-center p-5 
                shadow-[0_0_3px_0px_#000000] overflow-hidden"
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
                    <BiSolidQuoteLeft className="text-5xl text-emerald-950" />
                  </div>
                  <p className="mt-1 text-2xl font-medium text-emerald-950">
                    {item.title}
                  </p>
                  <p className="mt-3 text-emerald-950/90">{item.des}</p>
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

      {/* -----------------proven and trusted--------------------------- */}
      <div className="mt-24 mb-24  w-[80%] mx-auto flex gap-x-10">
        <div className="w-[50%]">
          <p className="text-emerald-950 font-medium">PROVEN & TRUSTED</p>
          <p className="mt-3 font-bold text-6xl text-emerald-950">
            Backed by Results, Built on Relationships
          </p>
          <p className="mt-7 text-emerald-950">
            Brikly has become a name homeowners trust. Whether it’s new
            construction or custom renovation, you’re in good company when you
            build with Brikly. Our strong partnerships are a reflection of the
            confidence our clients place in us — project after project.
          </p>
          <div className="mt-7 text-emerald-950  font-semibold flex gap-x-7">
            <div className="">
              <p className="pb-5 w-full border-b border-gray-200 text-5xl">
                100+
              </p>
              <p className="mt-2 font-bold text-xl">Satisfied Clients</p>
              <p className="mt-1 text-gray-600/80">
                Over 100 projects built with trust and excellence.
              </p>
            </div>

            <div>
              <p className="pb-5 w-full border-b border-gray-200 text-5xl">
                100 Yrs.
              </p>
              <p className="mt-2 font-bold text-xl">Structural Warranty</p>
              <p className="mt-1 text-gray-600/80">
                Structural coverage & quality you can count on.
              </p>
            </div>
          </div>
        </div>
        <div className="w-[50%] relative">
          <div className="w-full h-160 rounded-3xl pl-10">
            <img
              src="https://websitedemos.net/brikly-construction-company-04/wp-content/uploads/sites/1544/2025/07/Trust-Image.png"
              className="object-cover w-full h-full rounded-3xl"
            />
          </div>
          <div className="absolute bottom-11">
            <div className="w-46 h-30 bg-lime-300 flex items-center text-center rounded-2xl font-bold text-2xl text-emerald-950">
              <p>Long-Term Reliability</p>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------why brikly---------------------------- */}
      <div className="pt-26 pb-26 w-full mx-auto bg-gray-100">
        <div className="w-[80%] mx-auto flex gap-x-24">
          <div className="w-[40%]">
            <p className="font-medium">WHY BRIKLY</p>
            <p className="text-emerald-950 text-6xl font-bold">
              What Sets Us Apart?
            </p>
            <p className="mt-6 text-emerald-950/80">
              We’re more than just builders — we’re your trusted local partner.
              From smart design to solid delivery, every detail is handled with
              care, precision, and pride.
            </p>
          </div>

          <div className="w-[60%] flex gap-6 flex-wrap">
            {whatMakesUsApart.map((item, index) => {
              return (
                <>
                  <div className="w-70 h-auto rounded-3xl bg-white shadow-[0_0_1px_0px_#FFFFFF] pt-12 pl-8 pb-7 flex flex-col">
                    <div className="w-15 h-15 rounded-full flex items-center justify-center text-lime-400 text-4xl bg-emerald-950">
                      {item.icon}
                    </div>
                    <p className="mt-2 text-emerald-950 text-2xl font-semibold">
                      {item.title}
                    </p>
                    <p className="mt-1 text-gray-500">{item.des}</p>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>

      {/* ----------footer-------------------- */}
     
    </>
  );
};

export default Home;
