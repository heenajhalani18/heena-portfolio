"use client";

import { motion } from "framer-motion";
import {
  FaPaintBrush,
  FaMusic,
  FaBook,
  FaPuzzlePiece,
  FaTableTennis
} from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";

const hobbies = [
  {
    icon: <FaPaintBrush />,
    title: "Sketching",
  },
  {
    icon: <FaMusic />,
    title: "Playing Ukulele",
  },
  {
    icon: <FaPuzzlePiece />,
    title: "Rubik Cubes & Sudoku",
  },
  {
    icon: <FaBook />,
    title: "Reading Books",
  },
  {
    icon: <FaTableTennis />,
    title: "Badminton",
  },
  {
    icon: <MdBusinessCenter />,
    title: "Startup Enthusiast",
  },
];

export default function BeyondCode() {
  return (
    <section id="beyond-code" className="min-h-screen text-white px-6 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Beyond Code ✨
        </motion.h2>

        <p className="text-gray-400 mb-12 text-lg">
          Things I enjoy when I'm not building AI systems and backend products.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {hobbies.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:scale-105 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="text-4xl mb-4 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}