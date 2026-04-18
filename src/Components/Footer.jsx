import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white border-t border-gray-700 ">

      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-blue-400">
            Ashish Portfolio
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Built with React ⚛️
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 text-2xl">
          
          <a
            href="https://github.com/Ashish4321600"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 hover:scale-110 transition-all"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ashish-yadav-008951235"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-110 transition-all"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:your@email.com"
            className="hover:text-red-400 hover:scale-110 transition-all"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      {/* Bottom line */}
      <div className="text-center text-gray-500 text-sm py-4 border-t border-gray-800">
        © 2026 Ashish Yadav. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;