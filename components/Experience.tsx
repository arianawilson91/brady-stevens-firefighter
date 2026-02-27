"use client";

import { motion } from "framer-motion";
import { experience, education } from "@/lib/data";
import { HiBriefcase, HiAcademicCap } from "react-icons/hi";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[var(--font-oswald)] text-3xl sm:text-4xl font-bold tracking-wider uppercase section-heading mb-12">
            Experience & Education
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-red via-accent-orange to-border-subtle" />

          {/* Education Entry */}
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative pl-14 sm:pl-18 pb-10"
            >
              {/* Dot */}
              <div className="absolute left-2 sm:left-4 top-1 w-5 h-5 rounded-full bg-accent-orange border-4 border-bg-primary z-10" />

              <div className="bg-bg-card border border-border-subtle rounded-lg p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <HiAcademicCap className="text-accent-orange text-xl" />
                  <span className="text-xs text-accent-orange font-semibold tracking-widest uppercase">
                    Education — {edu.year}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{edu.school}</h3>
                <p className="text-text-secondary text-sm mt-1">
                  {edu.program} — {edu.location}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Work Experience */}
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative pl-14 sm:pl-18 pb-10"
            >
              {/* Dot */}
              <div className="absolute left-2 sm:left-4 top-1 w-5 h-5 rounded-full bg-accent-red border-4 border-bg-primary z-10" />

              <div className="bg-bg-card border border-border-subtle rounded-lg p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <HiBriefcase className="text-accent-red text-xl" />
                  <span className="text-xs text-accent-red font-semibold tracking-widest uppercase">
                    Work — {job.dates}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{job.role}</h3>
                <p className="text-text-secondary text-sm mt-1 mb-4">
                  {job.company} — {job.location}
                </p>
                <ul className="space-y-2">
                  {job.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="text-text-secondary text-sm leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-accent-red/50 before:rounded-full"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
