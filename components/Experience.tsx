"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    logo: "/8bit.png",
    company: "8 Bit Systems",
    role: "DevOps Intern",
    duration: "Jan 2026 - Present",
    points: [
      "Integrated Elasticsearch into Vendor Management System improving search efficiency.",
      "Used ELK Stack for monitoring and debugging workflows.",
      "Worked with Docker, Kubernetes basics and AWS deployment workflows.",
      "Improved backend scalability in collaborative environment."
    ]
  },
  {
    logo: "/oxyzo.png",
    company: "Oxyzo Financial Services",
    role: "Project Intern",
    duration: "May 2025 - June 2025",
    certificate: "/oxyzo-cert.pdf",
    points: [
      "Built OCR-based document correction pipeline using Python.",
      "Improved document readability by 90%.",
      "Worked with Tesseract, pdf2image and Pillow."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen text-white px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="border border-gray-800 bg-white/5 backdrop-blur-md rounded-xl p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Logo */}
                <div className="w-20 h-20">
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">
                    {exp.role}
                  </h3>

                  <p className="text-gray-400">
                    {exp.company}
                  </p>

                  <p className="text-gray-500 mb-4">
                    {exp.duration}
                  </p>

                  <ul className="list-disc ml-5 space-y-2 text-gray-300">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  {exp.certificate && (
                    <a
                      href={exp.certificate}
                      target="_blank"
                      className="inline-block mt-4 text-blue-400 hover:underline"
                    >
                      View Internship Certificate →
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}