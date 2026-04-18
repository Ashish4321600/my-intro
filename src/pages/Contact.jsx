import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center p-6">
      
      <div className="bg-gray-800/80 backdrop-blur-md border border-gray-700 p-8 rounded-2xl shadow-2xl w-full max-w-xl transition-all duration-300 hover:scale-105 hover:shadow-blue-500/20">
        
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">
          Contact Me
        </h2>

        <form className="flex flex-col gap-4">
          
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded bg-gray-700/60 border border-gray-600 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 transition-all"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded bg-gray-700/60 border border-gray-600 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 transition-all"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-3 rounded bg-gray-700/60 border border-gray-600 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 transition-all"
          ></textarea>

          <button className="bg-blue-500 hover:bg-blue-600 p-3 rounded font-semibold shadow-lg transition-all duration-300 hover:shadow-blue-500/50 hover:scale-105">
            Send Message
          </button>

        </form>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6 text-2xl">

          <a 
            href="https://www.linkedin.com/in/ashish-yadav-008951235" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-125 transition-all"
          >
            <FaLinkedin />
          </a>

          <a 
            href="https://github.com/Ashish4321600" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-gray-400 hover:scale-125 transition-all"
          >
            <FaGithub />
          </a>

          <a 
            href="mailto:ashishpawan20@gmail.com" 
            className="hover:text-red-400 hover:scale-125 transition-all"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

    </div>
  );
}

export default Contact;