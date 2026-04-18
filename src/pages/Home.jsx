import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [text, setText] = useState("");
  const fullText = "I build modern and responsive websites";

  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;

      if (i > fullText.length) clearInterval(typing);
    }, 60);

    return () => clearInterval(typing);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center text-white overflow-hidden bg-black">

      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>
      </div>

      {/* Main box */}
      <div className="relative text-center max-w-4xl px-6 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-10 shadow-2xl">

        {/* Name */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I'm <span className="text-blue-400">Ashish Yadav</span>
        </h1>

        {/* Typing text */}
        <p className="text-blue-300 text-lg md:text-xl h-8 mb-6">
          {text}<span className="animate-pulse">|</span>
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 flex-wrap mt-6">

          <Link
            to="/projects"
            className="border border-blue-400 px-6 py-3 rounded-lg hover:bg-blue-500/20 transition transform hover:scale-105"
          >
            View Projects
          </Link>

        </div>

        {/* Pages Section (UPDATED) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">

          <Link to="/about" className="bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 transition">
            👤 About
            <p className="text-sm text-white/60 mt-1">Know me better</p>
          </Link>

          <Link to="/projects" className="bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 transition">
            💻 Projects
            <p className="text-sm text-white/60 mt-1">My work</p>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Home;