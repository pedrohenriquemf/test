"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";

export default function Contact({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses = `w-full px-5 py-4 rounded-xl border outline-none transition-all duration-300 focus:ring-2 focus:ring-purple-500/50 ${
    darkMode
      ? "bg-white/[0.03] border-white/[0.08] text-white placeholder:text-neutral-600 focus:border-purple-500/50"
      : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder:text-neutral-400 focus:border-purple-400"
  }`;

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
              Contato
            </p>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Vamos criar algo{" "}
              <span className="gradient-text">incrível</span> juntos?
            </h2>
            <p
              className={`text-lg mb-10 ${
                darkMode ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              Conte-nos sobre seu projeto. Respondemos em até 24h com uma
              proposta personalizada.
            </p>

            <div className="space-y-6">
              {[
                { icon: Mail, text: "hello@studiovertex.com" },
                { icon: Phone, text: "+55 11 9999-9999" },
                { icon: MapPin, text: "São Paulo · Lisboa · New York" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <span
                    className={
                      darkMode ? "text-neutral-300" : "text-neutral-700"
                    }
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                >
                  <input
                    type="text"
                    placeholder="Seu nome"
                    required
                    className={inputClasses}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                >
                  <input
                    type="email"
                    placeholder="Seu e-mail"
                    required
                    className={inputClasses}
                  />
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <input
                  type="text"
                  placeholder="Assunto"
                  required
                  className={inputClasses}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <textarea
                  placeholder="Conte-nos sobre seu projeto..."
                  rows={5}
                  required
                  className={`${inputClasses} resize-none`}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
              >
                <button
                  type="submit"
                  className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white font-bold text-lg glow-hover flex items-center justify-center gap-3"
                >
                  {submitted ? (
                    "Mensagem Enviada! ✓"
                  ) : (
                    <>
                      Enviar Mensagem <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
