import React from "react";

function Projects() {
  const projectData = [
    {
      title: "e-Commerce Website",
      desc: "A modern e-Commerce website built with React and Node.js",
      netlify: "https://app.netlify.com/teams/ashish4321600",
      demo: "https://famous-squirrel-3fad2e.netlify.app/",
      image: "/ecommerce.webp",
    },
    {
      title: "Weather App",
      desc: "A weather application built with JavaScript and Tailwind CSS",
      netlify: "https://app.netlify.com/teams/ashish4321600",
      demo: "https://magenta-malabi-b4d745.netlify.app/",
      image: "/weather.png",
    },
    {
      title: "Calculator App",
      desc: "A simple calculator built with html, css",
      netlify: "https://app.netlify.com/teams/ashish4321600",
      demo: "https://effulgent-kleicha-d8e6df.netlify.app/",
      image: "/calculator.webp",
    },
    {
      title: "Todo App",
      desc: "Simple task manager using JavaScript",
      netlify: "https://app.netlify.com/teams/ashish4321600",
      demo: "https://radiant-pastelito-eaa38e.netlify.app/",
      image: "/toodo.png",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      
      <h2 className="text-3xl font-bold text-blue-400 text-center mb-10">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {projectData.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800/80 border border-gray-700 rounded-xl overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/30"
          >
            
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt="project"
                className="w-full h-40 object-contain hover:scale-110 transition-all duration-500"
              />
            </div>

            <div className="p-6">
              
              <h3 className="text-xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.desc}
              </p>

              {/* Buttons */}
              <div className="flex justify-between items-center">
                
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm transition-all hover:scale-105"
                >
                  Live Demo 🚀
                </a>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Projects;