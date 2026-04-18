import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css"

function About() {
  const [width, setWidth] = useState({
    html: "0%",
    css: "0%",
    js: "0%",
    react: "0%",
  });

  const [text, setText] = useState("");
  const fullText = "I am a passionate React Developer";

  // AOS animation
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  // typing effect
  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typing);
    }, 50);
  }, []);

  // skills animation
  useEffect(() => {
    setTimeout(() => {
      setWidth({
        html: "90%",
        css: "85%",
        js: "75%",
        react: "70%",
      });
    }, 500);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6 flex items-center justify-center">
      
      <div className="max-w-5xl w-full bg-gray-800/80 backdrop-blur-md border border-gray-700 p-8 rounded-2xl shadow-2xl">
        
        {/* Title */}
        <h2 data-aos="fade-up" className="text-3xl font-bold text-blue-400 mb-8 text-center">
          About Me
        </h2>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
          
          <img
            data-aos="zoom-in"
            src="/About-Me.png"
            alt="profile"
            className="w-40 h-40 rounded-full border-4 border-blue-500 shadow-lg"
          />

          <div data-aos="fade-left" className="text-center md:text-left">
            <p className="text-gray-300 text-lg mb-2">
              Hello, I am <span className="text-white font-semibold">Ashish Yadav</span>
            </p>

            {/* Typing */}
            <p className="text-blue-400 h-6">
              {text}|
            </p>

            <a
              href="/ashish's cv.pdf"
              download
              className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded shadow-lg transition-all hover:scale-105"
            >
              Download Resume
            </a>
          </div>

        </div>

        {/* Skills */}
        <div data-aos="fade-right" className="mb-10">
          <h3 className="text-2xl text-blue-400 mb-6 text-center">
            My Skills
          </h3>

          <div className="space-y-4">
            
            <div>
              <p>HTML</p>
              <div className="w-full bg-gray-700 rounded">
                <div
                  className="bg-blue-500 p-1 rounded transition-all duration-1000"
                  style={{ width: width.html }}
                ></div>
              </div>
            </div>

            <div>
              <p>CSS</p>
              <div className="w-full bg-gray-700 rounded">
                <div
                  className="bg-blue-500 p-1 rounded transition-all duration-1000"
                  style={{ width: width.css }}
                ></div>
              </div>
            </div>

            <div>
              <p>JavaScript</p>
              <div className="w-full bg-gray-700 rounded">
                <div
                  className="bg-blue-500 p-1 rounded transition-all duration-1000"
                  style={{ width: width.js }}
                ></div>
              </div>
            </div>

            <div>
              <p>React</p>
              <div className="w-full bg-gray-700 rounded">
                <div
                  className="bg-blue-500 p-1 rounded transition-all duration-1000"
                  style={{ width: width.react }}
                ></div>
              </div>
            </div>

          </div>
        </div>

        {/* Timeline */}
        <div data-aos="fade-up">
          <h3 className="text-2xl text-blue-400 mb-6 text-center">
            My Journey
          </h3>

          <div className="border-l-2 border-blue-500 pl-6 space-y-6">
            
            <div className="relative">
              <div className="absolute -left-7 top-1 w-5 h-5 bg-blue-500 rounded-full"></div>
              <h4 className="font-semibold">2023</h4>
              <p className="text-gray-400">Started learning HTML, CSS, JavaScript</p>
            </div>

            <div className="relative">
              <div className="absolute -left-7 top-1 w-5 h-5 bg-blue-500 rounded-full"></div>
              <h4 className="font-semibold">2024</h4>
              <p className="text-gray-400">Learned React and built projects</p>
            </div>

            <div className="relative">
              <div className="absolute -left-7 top-1 w-5 h-5 bg-blue-500 rounded-full"></div>
              <h4 className="font-semibold">2025</h4>
              <p className="text-gray-400">Created portfolio and improving skills</p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default About;