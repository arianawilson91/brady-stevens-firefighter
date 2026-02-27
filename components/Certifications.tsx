"use client";

import { motion } from "framer-motion";
import { certifications } from "@/lib/data";
import {
  HiShieldCheck,
  HiFire,
  HiTruck,
  HiClipboardList,
} from "react-icons/hi";
import { FaHeartPulse, FaTreeCity } from "react-icons/fa6";

const iconMap: Record<string, React.ReactNode> = {
  shield: <HiShieldCheck size={28} />,
  flame: <HiFire size={28} />,
  medical: <FaHeartPulse size={28} />,
  truck: <HiTruck size={28} />,
  wildfire: <FaTreeCity size={28} />,
  command: <HiClipboardList size={28} />,
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28 px-4 bg-bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-[var(--font-oswald)] text-3xl sm:text-4xl font-bold tracking-wider uppercase section-heading-center">
            Certifications & Training
          </h2>
          <p className="text-text-secondary mt-6 max-w-2xl mx-auto">
            Fully certified through the Florida Division of State Fire Marshal,
            NREMT, and federal wildland programs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-bg-card border border-border-subtle rounded-lg p-6 hover:border-accent-red/30 card-glow transition-all duration-300 group relative overflow-hidden"
            >
              {/* Red left accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-red to-accent-orange rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start gap-4">
                <div className="text-accent-red group-hover:text-accent-orange transition-colors mt-0.5 shrink-0">
                  {iconMap[cert.icon] || <HiShieldCheck size={28} />}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-white text-sm sm:text-base leading-tight">
                    {cert.name}
                  </h3>
                  <p className="text-text-secondary text-xs sm:text-sm mt-1.5">
                    {cert.issuer}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3">
                    {cert.date && (
                      <span className="text-xs text-accent-orange font-medium">
                        {cert.date}
                      </span>
                    )}
                    {cert.certNumber && (
                      <span className="text-xs text-text-secondary/60 font-mono">
                        {cert.certNumber}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
