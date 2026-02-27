"use client";

import { motion } from "framer-motion";
import { personalInfo, stats } from "@/lib/data";
import { HiUser } from "react-icons/hi";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[var(--font-oswald)] text-3xl sm:text-4xl font-bold tracking-wider uppercase section-heading mb-8">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-1"
          >
            <div className="aspect-[3/4] bg-bg-card rounded-lg border border-border-subtle flex flex-col items-center justify-center gap-4 overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-accent-red/10 flex items-center justify-center">
                <HiUser size={40} className="text-accent-red" />
              </div>
              <p className="text-text-secondary text-sm">Photo Coming Soon</p>
            </div>
          </motion.div>

          {/* Text + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2"
          >
            <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-8">
              {personalInfo.summary}
            </p>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="bg-bg-card border border-border-subtle rounded-lg p-4 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-bold gradient-text font-[var(--font-oswald)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-secondary mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
