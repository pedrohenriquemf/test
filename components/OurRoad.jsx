"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Rocket,
  Globe,
  Award,
  Cpu,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const milestones = [
  {
    year: "2010",
    title: "Fundação",
    desc: "Nascemos como um estúdio de design em São Paulo, com 3 pessoas e um sonho grande.",
    icon: Rocket,
    color: "from-purple-600 to-purple-400",
  },
  {
    year: "2013",
    title: "Primeiro Prêmio",
    desc: "Ganhamos nosso primeiro Awwwards SOTD, colocando nosso nome no mapa global.",
    icon: Award,
    color: "from-pink-600 to-pink-400",
  },
  {
    year: "2015",
    title: "Expansão Global",
    desc: "Abrimos escritórios em Lisboa e Nova York. De 3 para 25 talentos criativos.",
    icon: Globe,
    color: "from-orange-500 to-orange-400",
  },
  {
    year: "2018",
    title: "Design System V1",
    desc: "Lançamos nosso framework de design system open-source, usado por +500 empresas.",
    icon: Sparkles,
    color: "from-emerald-500 to-emerald-400",
  },
  {
    year: "2020",
    title: "IA & Inovação",
    desc: "Integramos inteligência artificial aos nossos processos criativos e produtos.",
    icon: Cpu,
    color: "from-cyan-500 to-cyan-400",
  },
  {
    year: "2026",
    title: "O Futuro",
    desc: "+50 talentos, 15 países, e uma missão: criar o impossível com tecnologia e arte.",
    icon: ArrowRight,
    color: "from-violet-600 to-violet-400",
  },
];

export default function OurRoad({ darkMode }) {
  const sectionRef = useRef(null);

  // Vertical scroll drives horizontal movement
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Map vertical scroll (0→1) to horizontal translation
  // We move from 0 to -(totalWidth - viewportWidth)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section id="ourroad" className="relative">
      {/* Section header - shown above the sticky area */}
      <div className="pt-32 pb-16 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4"
        >
          Nossa História
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black mb-4"
        >
          Our <span className="gradient-text">Road</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={`text-lg max-w-lg mx-auto ${
            darkMode ? "text-neutral-400" : "text-neutral-600"
          }`}
        >
          Role para baixo e veja nossa jornada se desdobrar para o lado →
        </motion.p>
      </div>

      {/* Tall container to create vertical scroll space */}
      <div ref={sectionRef} className="relative h-[300vh]">
        {/* Sticky viewport */}
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          {/* Horizontal moving container */}
          <motion.div style={{ x }} className="flex gap-8 pl-[10vw] pr-[40vw]">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5 }}
                className="flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[40vw] lg:w-[30vw]"
              >
                <div
                  className={`relative h-[420px] rounded-3xl border p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:scale-[1.02] ${
                    darkMode
                      ? "bg-white/[0.03] border-white/[0.08] hover:border-purple-500/30"
                      : "bg-white border-neutral-200 hover:border-purple-300 shadow-lg"
                  }`}
                >
                  {/* Background gradient accent */}
                  <div
                    className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${milestone.color} opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2`}
                  />

                  {/* Top */}
                  <div className="relative">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${milestone.color} flex items-center justify-center mb-6`}
                    >
                      <milestone.icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-6xl font-black gradient-text opacity-80">
                      {milestone.year}
                    </span>
                  </div>

                  {/* Bottom */}
                  <div className="relative">
                    <h3 className="text-2xl font-bold mb-3">
                      {milestone.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        darkMode ? "text-neutral-400" : "text-neutral-600"
                      }`}
                    >
                      {milestone.desc}
                    </p>
                  </div>

                  {/* Timeline connector line */}
                  {i < milestones.length - 1 && (
                    <div className="absolute top-1/2 -right-5 w-8 h-[2px] bg-gradient-to-r from-purple-500/50 to-transparent hidden lg:block" />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Progress indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-purple-500/30"
                whileInView={{ backgroundColor: "rgb(168 85 247)" }}
                viewport={{ once: false }}
              />
            ))}
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-12 right-8 flex items-center gap-2 text-purple-400/60 text-sm">
            <span>scroll</span>
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowRight size={16} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
