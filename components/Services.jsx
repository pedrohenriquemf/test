"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Palette,
  Code2,
  Megaphone,
  Film,
  BarChart3,
  Layers,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Interfaces intuitivas e visualmente marcantes que encantam usuários e geram conversão.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento Web",
    desc: "Aplicações performáticas com React, Next.js e as mais modernas tecnologias.",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    desc: "Estratégias data-driven que amplificam sua presença digital e ROI.",
  },
  {
    icon: Film,
    title: "Motion Design",
    desc: "Animações e vídeos que dão vida à sua marca e engajam audiências.",
  },
  {
    icon: BarChart3,
    title: "Analytics & SEO",
    desc: "Otimização contínua baseada em dados para maximizar resultados orgânicos.",
  },
  {
    icon: Layers,
    title: "Branding",
    desc: "Identidades visuais consistentes que comunicam a essência da sua marca.",
  },
];

function TiltCard({ children, darkMode }) {
  const [transform, setTransform] = useState("");

  const handleMouse = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTransform(
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`
    );
  };

  const handleLeave = () => setTransform("");

  return (
    <div
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ transform, transition: "transform 0.2s ease-out" }}
      className={`p-7 rounded-2xl border cursor-default group ${
        darkMode
          ? "bg-white/[0.02] border-white/[0.06] hover:border-purple-500/30"
          : "bg-white border-neutral-200 hover:border-purple-300 shadow-sm"
      }`}
    >
      {children}
    </div>
  );
}

export default function Services({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-32 px-6">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
            Serviços
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            O que fazemos de <span className="gradient-text">melhor</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <TiltCard darkMode={darkMode}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center mb-5">
                  <svc.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{svc.title}</h3>
                <p
                  className={`text-sm leading-relaxed ${
                    darkMode ? "text-neutral-400" : "text-neutral-600"
                  }`}
                >
                  {svc.desc}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
