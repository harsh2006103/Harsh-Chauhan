import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import Harsh from "../assets/Harsh.jpeg";

function Hero() {
  return (
    <section id="home">
      <div className="bg-gradient-to-br from-slate-950 via-[#120626] to-[#090d16]  text-white w-full overflow-x-hidden ">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center gap-10">
            {/* right side code */}
            <div>
              <p className="text-2xl font-serif text-white md:text-2xl text-center md:text-left">
                Hello, I'm
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center lg:text-left">
                <span>Harsh</span>
                <span className=" ml-2 bg-gradient-to-r from-blue-400 to-[#cf03fc] bg-clip-text text-transparent">
                  Chauhan
                </span>
              </h1>

              <h2 className="mt-2 md:text-3xl text-center md:text-left">
                <span className="font-semibold  bg-gradient-to-r from-blue-400 to-[#cf03fc] bg-clip-text text-transparent">
                  MERN FULL
                </span>
                <span className="ml-3 ">STACK DEVELOPER</span>
              </h2>

              <p className="mt-3 text-gray-300 text-base md:text-lg leading-7 md:leading-8 text-center md:text-left max-w-full md:max-w-lg">
                I build fast, responsive, and scalable web applications using
                React, Node.js, Express.js, and MongoDB. Passionate about
                creating modern user experiences and solving real-world
                problems.
              </p>
              {/* button */}
              <div className="flex  justify-center lg:justify-start items-center gap-4 mt-8 ">
                <button className="  px-2 py-2 rounded-lg border-2 border-[#cf03fc] bg-[#cf03fc]/10  hover:bg-[#cf03fc]">
                  <a  href="/Resume.png.jpeg" target="_blank">Download CV</a>
                </button>
                <div className="flex gap-4 text-2xl bg-gray-900 text-gray-300 border-2 border-gray-500 p-1 rounded-full  shadow-md">
                  {/* github */}
                  <a
                    href="https://github.com/harsh2006103"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub className="hover:text-[#ebe2e7] transition duration-300 " />
                  </a>
                </div>
                {/* linkedin */}
                <div className="flex gap-4 text-2xl bg-gray-900 text-gray-300 border-2 border-gray-500 p-1 rounded-full shadow-md">
                  <a
                    href="https://linkedin.com/in/harsh-chauhan-1a0232325"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaLinkedin className="hover:text-blue-500 transition duration-300 " />
                  </a>
                </div>
                {/* instagram */}
                <div className="flex gap-4 text-2xl bg-gray-900 text-gray-300 border-2 border-gray-500 p-1 rounded-full shadow-md">
                  <a
                    href="https://instagram.com/h_a_r_s_h_1106"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaInstagram className="hover:text-red-500 transition duration-300 " />
                  </a>
                </div>
                {/* facebook */}
                <div className="flex gap-4 text-2xl bg-gray-900 text-gray-300 border-2 border-gray-500 p-1 rounded-full shadow-md">
                  <a
                    href="https://facebook.com/Harsh Chauhan"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaFacebook className="hover:text-blue-500 transition duration-300 " />
                  </a>
                </div>
              </div>
              {/* MERN FULL FORM */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-5 text-sm md:text-base">
                <div className="bg-gray-900/90 font-bold text-white p-2 w-fit  border-l-2 border-green-400  mt-5 rounded-lg shadow-md flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  MongoDB
                </div>
                <div className="bg-gray-900/70 font-bold text-white p-2 w-fit  border-l-2 border-red-400  mt-5 rounded-lg shadow-md flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-red-400 animate-pulse" />
                  Express.js
                </div>

                <div className="bg-gray-900/70 font-bold text-white p-2 w-fit  border-l-2 border-blue-400  mt-5 rounded-lg shadow-md flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                  React
                </div>
                <div className="bg-gray-900/70 font-bold text-white p-2 w-fit  border-l-2 border-yellow-400  mt-5 rounded-lg shadow-md flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
                  Node.js
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-[#cf03fc] blur-2xl opacity-80 animate-spin"></div>

                {/* Profile Image */}
                <img
                  src={Harsh}
                  alt="Harsh Chauhan"
                  className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-[#cf03fc] shadow-2xl hover:scale-105 transition duration-300"
                />
              </div>
              <div>
                <h3 className="text-md font-bold mt-4 text-center text-gray-300">
                  Code • Create • Innovate
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden w-full mt-6 bg-[#cf03fc]  py-1    ">
          <div className="whitespace-nowrap animate-marquee ">
            <span className="mx-8 text-lg font-semibold text-black">
              MERN Full Stack Developer ~ Harsh Chauhan •
            </span>

            <span className="mx-8 text-lg font-semibold text-black">
              Frontend Developer • React • Tailwind CSS •
            </span>

            <span className="mx-8 text-lg font-semibold text-black">
              Backend Developer • Node.js • Express.js • MongoDB •
            </span>

            <span className="mx-8 text-lg font-semibold text-black">
              JavaScript • TypeScript • REST API Development •
            </span>

            <span className="mx-8 text-lg font-semibold text-black">
              Clean Code • Responsive Design • UI/UX Focused •
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
