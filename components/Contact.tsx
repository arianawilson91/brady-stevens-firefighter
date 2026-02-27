"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-[var(--font-oswald)] text-3xl sm:text-4xl font-bold tracking-wider uppercase section-heading-center">
            Get In Touch
          </h2>
          <p className="text-text-secondary mt-6 max-w-2xl mx-auto">
            Interested in discussing opportunities? I&apos;m actively seeking full-time
            firefighter positions in the Southwest Florida area.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Available badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-red/10 border border-accent-red/20 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-accent-red">
                Available for Full-Time Positions
              </span>
            </div>

            <div className="space-y-5">
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-bg-card border border-border-subtle rounded-lg flex items-center justify-center group-hover:border-accent-red/30 transition-colors">
                  <HiPhone className="text-accent-red text-xl" />
                </div>
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-wider">
                    Phone
                  </p>
                  <p className="text-white font-medium group-hover:text-accent-red transition-colors">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-bg-card border border-border-subtle rounded-lg flex items-center justify-center group-hover:border-accent-red/30 transition-colors">
                  <HiMail className="text-accent-red text-xl" />
                </div>
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-white font-medium group-hover:text-accent-red transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-bg-card border border-border-subtle rounded-lg flex items-center justify-center">
                  <HiLocationMarker className="text-accent-red text-xl" />
                </div>
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-wider">
                    Location
                  </p>
                  <p className="text-white font-medium">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form
              action={`https://formsubmit.co/${personalInfo.email}`}
              method="POST"
              className="bg-bg-card border border-border-subtle rounded-lg p-6 sm:p-8 space-y-5"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="#" />

              <div>
                <label
                  htmlFor="name"
                  className="block text-xs text-text-secondary uppercase tracking-wider mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-bg-primary border border-border-subtle rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-accent-red/50 transition-colors placeholder:text-text-secondary/40"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs text-text-secondary uppercase tracking-wider mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-bg-primary border border-border-subtle rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-accent-red/50 transition-colors placeholder:text-text-secondary/40"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs text-text-secondary uppercase tracking-wider mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="_subject"
                  className="w-full bg-bg-primary border border-border-subtle rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-accent-red/50 transition-colors placeholder:text-text-secondary/40"
                  placeholder="Job Opportunity"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs text-text-secondary uppercase tracking-wider mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-bg-primary border border-border-subtle rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-accent-red/50 transition-colors placeholder:text-text-secondary/40 resize-none"
                  placeholder="Tell me about the position..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent-red hover:bg-red-700 text-white py-3.5 rounded text-sm font-semibold tracking-widest uppercase transition-all hover:shadow-lg hover:shadow-accent-red/25"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
