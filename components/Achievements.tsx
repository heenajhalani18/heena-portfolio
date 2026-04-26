"use client";

import { motion } from "framer-motion";

const achievements = [
  {
    title: "Executive Head - Team Nayan",
    description:
      "Led university open-source community, organized tech events and mentored peers.",
  },
  {
    title: "Technical Member - Team Nayan",
    description:
      "Worked on collaborative technical initiatives and open-source activities.",
  },
  {
    title: "Ideathon Winner - StreeSafe",
    description:
      "Won ideathon for proposing women safety solution with real-time alerts and location tracking.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Achievements
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              className="border border-gray-800 bg-white/5 backdrop-blur-md rounded-xl p-6 hover:border-white/20 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}