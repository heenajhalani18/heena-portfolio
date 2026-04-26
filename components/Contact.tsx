"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen text-white px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Let’s Connect
        </motion.h2>

        <p className="text-gray-400 mb-10 text-lg">
          I’m always open to opportunities, collaborations, and interesting conversations around AI, backend engineering and product building.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="mailto:heenajhalani2004@gmail.com"
            className="border px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            Email
          </a>

          <a
            href="http://www.linkedin.com/in/heena2004"
            target="_blank"
            className="border px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/heenajhalani18"
            target="_blank"
            className="border px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}