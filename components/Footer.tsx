import { HiFire } from "react-icons/hi";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo / Name */}
          <div className="flex items-center gap-2">
            <HiFire className="text-accent-red text-xl" />
            <span className="font-[var(--font-oswald)] text-lg font-bold tracking-wider uppercase">
              Brady Stevens
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-text-secondary hover:text-white transition-colors tracking-wider uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-secondary/60">
            &copy; {new Date().getFullYear()} Brady Stevens. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary/40">
            Built with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
