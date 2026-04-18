import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaCode } from "react-icons/fa";
import { FiX, FiMenu } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative text-sm font-medium transition duration-300 ${
      isActive
        ? "text-blue-400"
        : "text-white/80 hover:text-blue-400"
    }`;

  return (
    <nav className=" top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 text-blue-400 font-bold text-xl">
          <FaCode className="text-2xl" />
          <span>Ashish</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/projects" className={linkClass}>Projects</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-black/80 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          <NavLink onClick={() => setOpen(false)} to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/projects" className={linkClass}>
            Projects
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;