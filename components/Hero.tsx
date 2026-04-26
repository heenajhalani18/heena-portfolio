"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode
} from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen text-white px-6 py-20 flex items-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi all, I'm Heena 👋
          </h1>

          <p className="text-gray-400 text-lg mt-6 leading-relaxed">
            A passionate AI & Backend Developer 🚀 with experience building
            intelligent systems using Python, FastAPI, Elasticsearch,
            Computer Vision, NLP and cloud technologies.
          </p>

          <div className="flex gap-4 mt-8 text-2xl">
            <a href="https://github.com/heenajhalani18" target="_blank">
              <FaGithub />
            </a>

            <a href="http://www.linkedin.com/in/heena2004" target="_blank">
              <FaLinkedin />
            </a>

            <a href="mailto:heenajhalani2004@gmail.com">
              <FaEnvelope />
            </a>

            <a href="https://leetcode.com/u/heena18/" target="_blank">
              <FaCode />
            </a>
          </div>

          <div className="flex gap-4 mt-8">
            <a
              href="#contact"
              className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="border px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              See My Resume
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-center"
        >
          <img
            src="/heena.png"
            alt="Heena"
            className="w-80 h-80 object-contain rounded-full border-4 border-blue-500 shadow-lg shadow-blue-500/20"
          />
        </motion.div>
      </div>
    </section>
  );
}