import { FaCode } from "react-icons/fa";
import { MdDns } from "react-icons/md";
import { BsDatabaseFillGear } from "react-icons/bs";
import { FaTools } from "react-icons/fa";
//frontend
const frontendSkills = [
  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
];
// backend

const backendSkills = [
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    icon: "https://cdn.simpleicons.org/express/white",
  },
];
// datbase
const databaseSkills = [
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
];

// tools
const toolSkills = [
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    icon: "https://img.icons8.com/ios-filled/100/FFFFFF/github.png",
  },
  {
    name: "VS Code",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  },
  {
    name: "Postman",
    icon: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
  },
  {
    name: "npm",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  },
  {
    name: "MERN Course",
    icon: "https://img.icons8.com/fluency/96/graduation-cap.png",
  },
];
function Skills() {
  return (
    <section id="skills">
      <div className="w-full bg-gradient-to-br from-slate-950 via-[#11092b] to-[#0a0d1a] py-16 px-5">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="mt-6 text-4xl font-bold">
              <span>My</span>
              <span className="text-blue-400 ml-3">Skills</span>
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-[#cf03fc] rounded-full mt-2"></div>
          </div>
          {/* frontend */}
          <div className="flex items-center gap-3 mb-6 mt-5">
            <FaCode className="text-[#cf03fc] text-3xl" />

            <div>
              <h2 className="text-2xl font-bold text-white">Frontend</h2>

              <div className="w-16 h-1 bg-[#cf03fc] rounded-full mt-2"></div>
            </div>
          </div>
          <div className="  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-10">
            {frontendSkills.map((skill) => (
              <div className="bg-slate-900/40 border border-slate-800 hover:border-[#cf03cf]/60 rounded-2xl p-6 flex flex-col items-center hover:scale-105 duration-500 hover:shadow-[0_0_25px_rgba(207,3,252,0.15)] ">
                <img src={skill.icon} alt={skill.name} className="w-8 h-8" />
                <h2 className="text-white mt-4 font-semibold">{skill.name}</h2>
              </div>
            ))}
          </div>
          {/* backend && database */}
          <div className="grid md:grid-cols-2 gap-3 mt-7">
            {/* backend */}
            <div>
              <div className="flex items-center gap-3 mt-5">
                <MdDns className="text-[#cf03fc] text-3xl" />
                <div>
                  <h2 className="text-2xl font-bold text-white">Backend</h2>
                  <div className="w-16 h-1 bg-[#cf03fc] rounded-full mt-2"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-10 ">
                {backendSkills.map((skill) => (
                  <div className="bg-slate-900/40 border border-slate-800 hover:border-[#cf03cf]/40 rounded-xl p-6 flex flex-col items-center hover:scale-105 duration-300 hover:shadow-[0_0_20px_rgba(207,3,252,0.15)]">
                    <img src={skill.icon} className="h-8 w-8" />
                    <h2 className="text-white mt-4  font-semibold ">
                      {skill.name}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
            {/* database */}
            <div>
              <div className="flex items-center gap-3 mt-5">
                <BsDatabaseFillGear className="text-3xl text-[#cf03cf]" />
                <div>
                  <h2 className="text-2xl font-bold text-white">Database</h2>
                  <div className="w-16 h-1 bg-[#cf03cf] rounded-full mt-2  "></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-10">
                {databaseSkills.map((skill) => (
                  <div className="bg-slate-900/40 border border-slate-800 hover:border-[#cf03cf]/40 rounded-xl p-6 flex flex-col items-center hover:scale-105 duration-300 hover:shadow-[0_0_20px_rgba(207,3,252,0.15)]">
                    <img src={skill.icon} className="h-8 w-8 " />
                    <h2 className="text-white mt-4 font-semibold">
                      {skill.name}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-5">
            <FaTools className="text-[#cf03cf] text-3xl" />
            <div>
              <h2 className="text-2xl font-bold text-white ">Tools</h2>
              <div className="w-10  h-1 bg-[#cf03cf] rounded-full mt-2 "></div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-10">
            {toolSkills.map((skill) => (
              <div className="bg-slate-900/60 border border-slate-800 hover:border-[#cf03cf]/40 rounded-xl p-6 flex flex-col items-center hover:scale-105 duration-300 hover:shadow-[0_0_20px_rgba(207,3,252,0.15)] ">
                <img src={skill.icon} className="w-8 h-8" />
                <h2 className="text-white mt-4 font-semibold">{skill.name}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default Skills;
