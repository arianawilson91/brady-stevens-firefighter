"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import {
  HiFire,
  HiTruck,
  HiSearch,
  HiUserGroup,
  HiClipboardList,
} from "react-icons/hi";
import {
  FaHeartPulse,
  FaTreeCity,
  FaMaskFace,
  FaRadio,
  FaWrench,
  FaPersonRunning,
  FaRadiation,
} from "react-icons/fa6";

const iconMap: Record<string, React.ReactNode> = {
  fire: <HiFire size={20} />,
  tree: <FaTreeCity size={20} />,
  medical: <FaHeartPulse size={20} />,
  mask: <FaMaskFace size={20} />,
  search: <HiSearch size={20} />,
  hazmat: <FaRadiation size={20} />,
  truck: <HiTruck size={20} />,
  radio: <FaRadio size={20} />,
  wrench: <FaWrench size={20} />,
  fitness: <FaPersonRunning size={20} />,
  team: <HiUserGroup size={20} />,
  command: <HiClipboardList size={20} />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 px-4 bg-bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-[var(--font-oswald)] text-3xl sm:text-4xl font-bold tracking-wider uppercase section-heading-center">
            Skills & Capabilities
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-bg-card border border-border-subtle rounded-lg p-4 flex items-center gap-3 hover:border-accent-red/30 hover:bg-bg-card-hover transition-all duration-300 group cursor-default"
            >
              <div className="text-accent-red group-hover:text-accent-orange transition-colors shrink-0">
                {iconMap[skill.icon] || <HiFire size={20} />}
              </div>
              <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
