"use client";

import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaAws
} from "react-icons/fa";

import {
  SiFastapi,
  SiElasticsearch,
  SiMysql,
  SiTensorflow
} from "react-icons/si";

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen text-white px-6 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side Icons */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            What I Do
          </h2>

          <div className="grid grid-cols-3 gap-6 text-5xl text-gray-300">
            <FaPython />
            <FaReact />
            <FaDocker />
            <FaGitAlt />
            <FaGithub />
            <FaJava />
            <SiFastapi />
            <SiElasticsearch />
            <SiMysql />
            <SiTensorflow />
          </div>
        </motion.div>

        {/* Right Side Description */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h3 className="text-2xl font-semibold mb-6">
            AI & Backend Developer who loves solving real-world problems
          </h3>

          <div className="space-y-4 text-gray-400 text-lg">
            <p>
              ⚡ Build AI-powered applications using NLP, Computer Vision and Machine Learning
            </p>

            <p>
              ⚡ Develop backend systems using FastAPI, Flask and REST APIs
            </p>

            <p>
              ⚡ Work with Elasticsearch, ELK stack and scalable search systems
            </p>

            <p>
              ⚡ Explore Docker, Kubernetes and AWS deployment workflows
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}