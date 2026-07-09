import React, { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#040712] text-white p-4 shadow-xl border-b border-slate-900/50">
      <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
        {/* Name/Logo */}
        <h1 className="font-bold text-2xl bg-gradient-to-r from-blue-400 to-[#cf03fc] bg-clip-text text-transparent">
          Harsh.Dev
        </h1>

        {/* Desktop Menu  */}
        <div className="ml-auto space-x-10 hidden md:flex ">
          <a
            href="#home"
            
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 border-b-2 border-transparent hover:border-[#cf03fc] pb-1 text-lg"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 border-b-2 border-transparent hover:border-[#cf03fc] pb-1 text-lg"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 border-b-2 border-transparent hover:border-[#cf03fc] pb-1 text-lg"
          >
            Skills
          </a>
          <a
            href="#project"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 border-b-2 border-transparent hover:border-[#cf03fc] pb-1 text-lg"
          >
            Project
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 border-b-2 border-transparent hover:border-[#cf03fc] pb-1 text-lg"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-1xl text-[#cf03fc] font-bold focus:outline-none transition duration-300"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Menu Dropdown  */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 border-t border-gray-700 pt-4 animate-fadeIn">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 py-1 text-lg pl-2 border-l-2 border-transparent hover:border-[#cf03fc]"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 py-1 text-lg pl-2 border-l-2 border-transparent hover:border-[#cf03fc]"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 py-1 text-lg pl-2 border-l-2 border-transparent hover:border-[#cf03fc]"
          >
            Skills
          </a>
          <a
            href="#project"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 py-1 text-lg pl-2 border-l-2 border-transparent hover:border-[#cf03fc]"
          >
            Project
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="hover:text-[#cf03fc] transition duration-300 py-1 text-lg pl-2 border-l-2 border-transparent hover:border-[#cf03fc]"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
