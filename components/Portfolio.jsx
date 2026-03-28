"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Nova Banking App",
    category: "UI/UX · Mobile",
    color: "from-purple-600 to-blue-500",
    height: "h-80",
  },
  {
    title: "Eco Fashion Brand",
    category: "Branding · E-commerce",
    color: "from-pink-500 to-rose-400",
    height: "h-96",
  },
  {
    title: "AI Dashboard",
    category: "Web App · Data Viz",
    color: "from-orange-500 to-yellow-400",
    height: "h-72",
  },
  {
    title: "Metropolis Real Estate",
    category: "Website · 3D",
    color: "from-emerald-500 to-teal-400",
    height: "h-96",
  },
  {
    title: "SoundWave Music",
    category: "App · Motion",
    color: "from-violet-600 to-purple-400",
    height: "h-80",
  },
  {
    title: "Quantum SaaS",
    category: "Web App · Design System",
    color: "from-cyan-500 to-blue-400",
    height: "h-72",
  },
];

export default function Portfolio({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
            Portfólio
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Projetos <span className="gradient-text">selecionados</span>
          </h2>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="break-inside-avoid"
            >
              <div
                className={`relative ${project.height} rounded-2xl bg-gradient-to-br ${project.color} overflow-hidden group cursor-pointer`}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

                {/* Content on hover */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <p className="text-white/70 text-sm font-medium mb-1">
                    {project.category}
                  </p>
                  <div className="flex items-center justify-between">
                    <h3 className="text-white text-xl font-bold">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-6 left-6 w-16 h-16 border-2 border-white rounded-full" />
                  <div className="absolute bottom-10 right-10 w-24 h-24 border border-white rounded-2xl rotate-12" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
