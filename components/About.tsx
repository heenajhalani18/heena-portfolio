"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen text-white px-6 py-20">
      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          I'm Heena Jhalani, a Computer Science student specializing in
          Artificial Intelligence at Banasthali Vidyapith. I enjoy building
          products that combine AI with real-world impact—from emotion-based
          movie recommendation systems like MoodFlix to vector-search-powered
          resume analysis tools.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed mt-6">
          Beyond coding, I’ve led technical communities through Team Nayan,
          participated in hackathons, and love solving problems through
          technology, startups, and innovation.
        </p>
      </motion.div>
    </section>
  );
}