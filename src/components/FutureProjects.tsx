"use client";

import { motion } from "framer-motion";
import { futureProjects } from "@/data/info";
import { Hammer, Loader2, Sparkles } from "lucide-react";

export default function FutureProjects() {
  return (
    <section id="upcoming" className="section-padding bg-[var(--card-bg)]/30 overflow-hidden relative">
      {/* Decorative gradient blur */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] font-black tracking-[0.2em] uppercase text-blue-500 bg-blue-500/10 rounded-full mb-6 border border-blue-500/20">
            <Sparkles size={12} /> Roadmap
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter leading-tight">Next Frontier: <span className="gradient-text">Upcoming Systems</span></h2>
          <p className="text-[var(--secondary)] max-w-2xl mx-auto text-lg font-medium">
            Building the next generation of AI-driven tools to solve complex societal and technical challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {futureProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="p-10 rounded-[3rem] glass border border-[var(--border)] relative overflow-hidden group hover:border-[var(--primary)]/50 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 p-8">
                <Loader2 size={32} className="text-[var(--primary)] animate-spin-slow opacity-10 group-hover:opacity-30 transition-opacity" />
              </div>
              
              <div className="mb-6 flex items-center gap-3">
                <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-[var(--primary)] text-white rounded-lg shadow-lg shadow-blue-500/20">
                  {project.status}
                </span>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-[var(--border)] to-transparent" />
              </div>

              <h3 className="text-2xl font-black mb-4 tracking-tight group-hover:text-[var(--primary)] transition-colors">{project.title}</h3>
              <p className="text-lg text-[var(--secondary)] mb-8 leading-relaxed font-medium">
                {project.description}
              </p>
              
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[var(--primary)]">
                <Hammer size={14} />
                <span>Stack: {project.tech}</span>
              </div>
              
              {/* Animated hover gradient */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[var(--primary)] to-cyan-400 group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

