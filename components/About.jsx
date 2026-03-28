"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Globe, Zap, Users } from "lucide-react";

const stats = [
  { icon: Sparkles, value: "200+", label: "Projetos Entregues" },
  { icon: Globe, value: "15", label: "Países Atendidos" },
  { icon: Zap, value: "98%", label: "Satisfação" },
  { icon: Users, value: "50+", label: "Talentos Criativos" },
];

export default function About({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl -translate-y-1/2" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
              Sobre Nós
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Onde <span className="gradient-text">criatividade</span> encontra
              tecnologia
            </h2>
            <p
              className={`text-lg leading-relaxed mb-6 ${
                darkMode ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              Desde 2010, a Studio Vertex transforma visões ambiciosas em
              realidades digitais. Somos uma equipe multidisciplinar de
              designers, desenvolvedores e estrategistas que acredita no poder do
              design para mudar negócios.
            </p>
            <p
              className={`text-lg leading-relaxed ${
                darkMode ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              Nosso approach combina estética arrojada com engenharia robusta,
              criando produtos digitais que não apenas impressionam visualmente,
              mas entregam resultados mensuráveis.
            </p>
          </motion.div>

          {/* Right - stats grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${
                  darkMode
                    ? "bg-white/[0.03] border-white/[0.06] hover:border-purple-500/30"
                    : "bg-white border-neutral-200 hover:border-purple-300 shadow-sm"
                }`}
              >
                <stat.icon className="w-8 h-8 text-purple-400 mb-4" />
                <p className="text-3xl font-black gradient-text mb-1">
                  {stat.value}
                </p>
                <p
                  className={`text-sm ${
                    darkMode ? "text-neutral-500" : "text-neutral-500"
                  }`}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
