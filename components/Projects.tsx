"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "MoodFlix 🎬",
    description:
      "AI-powered movie recommendation system using real-time facial emotion detection.",
    tech: ["React", "Python", "OpenAI", "TMDb API"],
    link: "#",
    images: ["/moodflix1.png", "/moodflix2.png"],
  },
  {
    title: "Resume AI Analyzer 🤖",
    description:
      "AI-based system that analyzes resumes using vector search and NLP.",
    tech: ["Python", "FastAPI", "Vector Search", "ELK"],
    link: "#",
    images: ["/resumeai.png"],
  },
  {
    title: "PDF Converter 📄",
    description:
      "Backend utility that converts PDFs into multiple formats efficiently.",
    tech: ["Python"],
    link: "#",
    // no images
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen text-white px-6 py-20">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="border border-gray-800 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-xl p-6 hover:scale-105 hover:border-white/30 transition duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            {/* 👇 IMAGE OR PLACEHOLDER */}
            {/* 👇 IMAGE GRID */}
{project.images && project.images.length > 0 ? (
  <div
    className={`mb-4 grid gap-2 ${
      project.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
    }`}
  >
    {project.images.map((img, i) => (
      <img
        key={i}
        src={img}
        alt={project.title}
        className="rounded-lg w-full h-40 object-cover"
      />
    ))}
  </div>
) : (
  <div className="h-40 mb-4 flex items-center justify-center bg-gray-900 rounded-lg text-gray-500">
    Backend / CLI Tool
  </div>
)}

            {/* 👇 TITLE */}
            <h3 className="text-xl font-semibold mb-3">
              {project.title}
              {index === 0 && (
                <span className="ml-2 text-xs bg-white text-black px-2 py-1 rounded">
                  Featured
                </span>
              )}
            </h3>

            {/* 👇 DESCRIPTION */}
            <p className="text-gray-400 mb-4">
              {project.description}
            </p>

            {/* 👇 TECH STACK */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-sm border px-2 py-1 rounded-md"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* 👇 LINK */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              View Code →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}