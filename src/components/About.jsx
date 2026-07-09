import { FaRegUserCircle } from "react-icons/fa";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { IoLocationOutline } from "react-icons/io5";
import { MdCastForEducation } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa6";
import { FaRegClock } from "react-icons/fa";

function About() {
  return (
    <section id="about">
      <div className="bg-gradient-to-br from-[#090d16] via-[#160b30] to-slate-950">
        {/* right side */}
        <div className="max-w-7xl mx-auto px-5 overflow-x-hidden py-16">
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-10 mt-5">
            <div>
              <h3 className="text-1xl font-bold text-blue-400 ">
                GET TO KNOW ME
              </h3>
              <h1 className="mt-2 text-4xl font-bold">
                <span>About</span>
                <span className="text-blue-400 ml-3">ME</span>
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-[#cf03fc] rounded-full mt-2"></div>
              <h5 className="mt-3 text-gray-300">
                <p> i'm MERN FULL Stack developer and a BCA student. </p>
                <p>i like building modern, responsive and user-friendly.</p>
              </h5>

              {/* this my information */}
              <div className="grid grid-cols-2 gap-2">
                {/* name */}
                <div className=" flex-wrap bg-gray-800/70 mt-5 rounded-2xl w-full min-w-0  text-gray-300 px-4 py-3 border-l-4 border-b-2 hover:border-blue-400 border-[#cf03fc] hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-3">
                    <FaRegUserCircle className="text-3xl text-blue-400 mt-1.5" />
                    <div>
                      <p className="text-sm text-gray-400">Name</p>
                      <p className="text-sm lg:text-lg font-semibold text-white">
                        Harsh Chauhan
                      </p>
                    </div>
                  </div>
                </div>
                {/* Date of birth */}
                <div className="flex-wrap bg-gray-800/70 mt-5 rounded-2xl w-full min-w-0 text-gray-300 px-4 py-3  border-l-4 border-b-2 border-[#cf03fc]  hover:border-blue-400 hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-3 ">
                    <LiaBirthdayCakeSolid className="text-3xl text-blue-400 mt-1.5 " />
                    <div>
                      <p className="text-sm text-gray-400">Date of Birth</p>
                      <p className="text-sm font-semibold text-white lg:text-lg ">
                        11 Nov 2006
                      </p>
                    </div>
                  </div>
                </div>
                {/* Location */}
                <div className="flex-wrap bg-gray-800/70 mt-5 rounded-2xl w-full min-w-0 text-gray-300 px-4 py-3 border-l-4 border-b-2 border-[#cf03fc] hover:border-blue-400 hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-3 ">
                    <IoLocationOutline className="text-3xl text-blue-400 mt-1.5 " />
                    <div>
                      <p className="text-sm text-gray-400">Location</p>
                      <p className="text-sm font-semibold text-white lg:text-lg ">
                        Surat, Gujarat
                      </p>
                    </div>
                  </div>
                </div>
                {/* Education */}
                <div className="flex-wrap bg-gray-800/70 mt-5 rounded-2xl w-full min-w-0 text-gray-300 px-4 py-3 border-l-4 border-b-2 hover:border-blue-400 border-[#cf03fc]  hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-3 ">
                    <MdCastForEducation className="text-3xl text-blue-400 mt-1.5 " />
                    <div>
                      <p className="text-sm text-gray-400">Education</p>
                      <p className="text-sm font-semibold text-white lg:text-lg ">
                        BCA(Current)
                      </p>
                    </div>
                  </div>
                </div>
                {/* Email */}
                <div className="flex-wrap bg-gray-800/70 mt-5 rounded-2xl w-full min-w-0  text-gray-300 px-4 py-3 border-l-4 border-b-2 hover:border-blue-400 border-[#cf03fc] hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-3 ">
                    <FaWhatsapp className="text-3xl text-blue-400 mt-1.5 " />
                    <div>
                      <p className="text-sm text-gray-400">Whatsapp</p>
                      <p className="text-sm font-semibold text-white lg:text-lg ">
                        8758609930
                      </p>
                    </div>
                  </div>
                </div>
                {/* Language */}
                <div className="flex-wrap bg-gray-800/70 mt-5 rounded-2xl w-full min-w-0 text-gray-300 px-4 py-3  border-l-4 border-b-2  border-[#cf03fc] hover:border-blue-400 hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-3 ">
                    <FaRegClock className="text-3xl text-blue-400 mt-1.5 " />
                    <div>
                      <p className="text-sm text-gray-400">Availability</p>
                      <p className="text-sm font-semibold text-white lg:text-lg ">
                        Open to Work
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* left side code */}
            <div className="mt-5">
              <h2 className="text-4xl font-bold text-white ">
                My <span className="text-blue-400">Journey</span>
              </h2>
              <div className="bg-gradient-to-r from-blue-400 to-[#cf03fc] w-20 h-1 rounded-full mt-3"></div>
              {/* glow circle & first Box*/}
              <div className="relative border-l-2  border-[#cf03fc] ml-5 mt-5 ">
                <div className="relative pl-10 pb-10 ">
                  <span className="absolute -left-[13px]  flex h-6 w-6   ">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping "></span>
                    <span className="relative inline-flex h-6 w-6 rounded-full bg-[#cf03fc] "></span>
                  </span>

                  <div className="border border-[#cf03fc] bg-gray-800/70 rounded-xl p-5 hover:scale-105 transition-all duration-500">
                    <h2 className="text-3xl font-bold text-[#cf03fc]">2024</h2>
                    <p className="text-gray-300 mt-2">
                      Started my BCA journey and gained a strong foundation in
                      IT fundamentals. Learned programming basics, computer
                      concepts, and problem-solving skills.
                    </p>
                  </div>
                </div>
                {/* second box  */}
                <div className="relative pl-10 pb-10">
                  <span className="absolute -left-[13px] flex h-6 w-6">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping"></span>
                    <span className=" relative inline-flex  h-6 w-6 rounded-full  bg-[#cf03fc]"></span>
                  </span>
                  <div className="border border-[#cf03fc] bg-gray-800/70 rounded-xl p-5 hover:scale-105 transition-all duration-500">
                    <h2 className="text-3xl font-bold text-[#cf03fc]">2025</h2>
                    <p className="text-gray-300 mt-2">
                      Mastered the MERN Stack (MongoDB, Express.js, React.js,
                      Node.js). Built responsive full-stack applications and
                      improved development skills.
                    </p>
                  </div>
                </div>
                {/* thred box */}
                <div className="relative pl-10 ">
                  <span className="absolute -left-[13px] flex h-6 w-6">
                    <span className="absolute h-full w-full rounded-full bg-white opacity-70 animate-ping"></span>
                    <span className="relative h-6 w-6 rounded-full bg-[#cf03fc]"></span>
                  </span>
                  <div className="border border-[#cf03cf] bg-gray-800/70 rounded-xl p-5  hover:scale-105 transition-all duration-500">
                    <h2 className="text-3xl font-bold text-[#cf03fc] ">2026</h2>
                    <p className="text-gray-300 mt-2">
                      Started building real-world projects to strengthen
                      practical experience.
                    </p>
                    <p className="text-gray-300 mt-2">
                      ✅ Task Manager &nbsp;&nbsp; 💰 Money Tracker &nbsp;&nbsp;
                      🛒 E-Commerce Website
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
