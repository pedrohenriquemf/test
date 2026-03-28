"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Instagram, Sun, Moon } from "lucide-react";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer({ darkMode, toggleTheme }) {
  return (
    <footer
      className={`relative border-t py-10 px-6 ${
        darkMode ? "border-white/5" : "border-neutral-200"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="text-lg font-extrabold tracking-tight">
          <span className="gradient-text">Studio</span>
          <span>Vertex</span>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={social.label}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                darkMode
                  ? "bg-white/5 hover:bg-purple-500/20 text-neutral-400 hover:text-purple-400"
                  : "bg-neutral-100 hover:bg-purple-100 text-neutral-500 hover:text-purple-600"
              }`}
            >
              <social.icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>

        {/* Right side: theme toggle + copyright */}
        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              darkMode
                ? "bg-white/5 hover:bg-yellow-500/20 text-neutral-400 hover:text-yellow-400"
                : "bg-neutral-100 hover:bg-indigo-100 text-neutral-500 hover:text-indigo-600"
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <span
            className={`text-sm ${
              darkMode ? "text-neutral-600" : "text-neutral-400"
            }`}
          >
            © 2026 Studio Vertex
          </span>
        </div>
      </div>
    </footer>
  );
}
