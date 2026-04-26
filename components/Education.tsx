"use client";

import { motion } from "framer-motion";

const educationData = [
  {
    logo: "/banasthali.png",
    institution: "Banasthali Vidyapith",
    degree: "B.Tech Computer Science - Artificial Intelligence",
    duration: "Aug 2022 - May 2026",
    score: "CGPA: 8.4/10",
  },
  {
    logo: "/xaviers.png",
    institution: "Saint Xavier’s Sr. Sec. School, Jaipur",
    degree: "Class XII",
    duration: "2022",
    score: "76%",
  },
  {
    logo: "/xaviers.png",
    institution: "Saint Xavier’s Sr. Sec. School, Jaipur",
    degree: "Class X",
    duration: "2020",
    score: "90%",
  },
];

export default function Education() {
  return (
    <section id="education" className="min-h-screen text-white px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Education
        </motion.h2>

        <div className="space-y-6">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className="flex flex-col md:flex-row items-center md:items-start gap-6 border border-gray-800 bg-white/5 backdrop-blur-md rounded-xl p-6 hover:border-white/20 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              {/* Logo */}
              <div className="w-20 h-20 flex-shrink-0">
                <img
                  src={edu.logo}
                  alt={edu.institution}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl font-semibold">
                  {edu.institution}
                </h3>

                <p className="text-gray-400 mt-2">
                  {edu.degree}
                </p>

                <p className="text-gray-500 mt-1">
                  {edu.duration}
                </p>

                <p className="mt-2 text-white font-medium">
                  {edu.score}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}