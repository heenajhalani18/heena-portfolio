"use client";

import { motion } from "framer-motion";

export default function FunSection() {
  return (
    <section className="bg-black text-white py-10">
      <motion.div
        className="max-w-4xl mx-auto flex flex-col items-center text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <img
          src="/coding.gif"
          alt="coding animation"
          className="w-72 mb-6 rounded-xl"
        />

        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Building cool things with code ✨
        </h2>

        <p className="text-gray-400 max-w-2xl">
          From AI systems and search infrastructure to fun side projects,
          I enjoy building products that solve real-world problems.
        </p>
      </motion.div>
    </section>
  );
}