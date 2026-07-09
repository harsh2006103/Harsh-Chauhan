import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { FaTasks } from "react-icons/fa";

const project = [
  {
    id: 1,
    title: "Task Manager",
    description: `Developed a responsive E-Commerce website using the MERN Stack.
                  Users can browse products and manage their shopping cart.
                  Implemented secure authentication and order management features.
                  Designed a modern, responsive, and user-friendly interface.
                  Built with MongoDB, Express.js, React.js, and Node.js.`,

    tech: ["React", "Node.js", "Express", "MongoDB"],
    icon: FaTasks,
    live: "https://your-live-demo-link.com",
    github: "https://github.com/harsh2006103",
  },
  {
    id: 1,
    title: "Money Tracker",
    description: `Developed a responsive Money Tracker using the MERN Stack.
                  Users can manage income, expenses, and financial records.
                  Implemented secure authentication and transaction management.
                  Designed a simple, responsive, and user-friendly interface.
                  Built with MongoDB, Express.js, React.js, and Node.js.`,

    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://your-live-demo-link.com",
    github: "https://github.com/harsh2006103",
  },
  {
    id: 1,
    title: "E-commerce",
    description: `Developed a responsive E-Commerce website using the MERN Stack.
                  Users can browse products and manage their shopping cart.
                  Implemented secure authentication and order management features.
                  Designed a modern, responsive, and user-friendly interface.
                  Built with MongoDB, Express.js, React.js, and Node.js.`,

    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://your-live-demo-link.com",
    github: "https://github.com/harsh2006103",
  },
];

function Project() {
  return (
    <section id="project">
      <div className="bg-gradient-to-br from-[#0a0d1a] via-[#140628] to-slate-950 py-16 px-5">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="mt-6 text-4xl font-bold">
              <span>My</span>
              <span className="text-blue-400 ml-3 ">Work</span>
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-[#cf03fc] rounded-full mt-2  "></div>
            <p className=" text-gray-400 mt-2 mb-10">
              Some projects built using the MERN Stack.
            </p>
          </div>
          {/* creating a card's */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {project.map((projects) => (
              <div className="bg-gray-900/60 rounded-2xl border border-gray-700 p-6 hover:border-[#cf03cf]/40  hover:shadow-[0_0_20px_rgba(207,3,252,0.15)] hover:scale-105 transition-all duration-500">
                {/* title */}
                <div>
                  <h3 className=" text-2xl font-bold text-white  ">
                    {projects.title}
                  </h3>
                </div>
                {/* description */}
                <p className="text-gray-400 mt-3">{projects.description}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {projects.tech.map((item) => (
                    <span className="px-3 py-1 rounded-full bg-gray-500 font-medium text-sm text-black">
                      {item}
                    </span>
                  ))}
                </div>
                {/* button */}
                <div className="flex justify-between mt-8">
                  <a
                    href={projects.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors duration-500"
                  >
                    Show <FiExternalLink />
                  </a>
                  <a
                    href={projects.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-1 items-center text-green-600 hover:text-green-300 transition-colors duration-500   "
                  >
                    <FaGithub className="text-xl" /> Github
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default Project;
