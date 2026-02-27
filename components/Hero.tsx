"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { HiChevronDown } from "react-icons/hi";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Subtle animated particles / ember effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-red/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-orange/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-1.5 border border-accent-red/30 rounded-full text-xs sm:text-sm tracking-widest uppercase text-accent-red font-medium">
            Available for Full-Time Positions
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-[var(--font-oswald)] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight uppercase fire-glow mb-4"
        >
          {personalInfo.name.split(" ")[0]}{" "}
          <span className="gradient-text">
            {personalInfo.name.split(" ")[1]}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm sm:text-base md:text-lg text-text-secondary tracking-[0.2em] uppercase font-medium mb-6"
        >
          {personalInfo.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-lg text-text-secondary/70 max-w-2xl mx-auto mb-10"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#certifications"
            className="bg-accent-red hover:bg-red-700 text-white px-8 py-3.5 rounded text-sm font-semibold tracking-widest uppercase transition-all hover:shadow-lg hover:shadow-accent-red/25"
          >
            View Certifications
          </a>
          <a
            href="#contact"
            className="border border-white/20 hover:border-white/40 text-white px-8 py-3.5 rounded text-sm font-semibold tracking-widest uppercase transition-all hover:bg-white/5"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-text-secondary/50 hover:text-text-secondary transition-colors">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <HiChevronDown size={20} className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
