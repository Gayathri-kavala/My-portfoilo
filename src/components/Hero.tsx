"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/info";
import { ArrowRight, Code2, User, FileDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block px-4 py-1.5 mb-8 text-xs font-bold tracking-widest uppercase border border-[var(--primary)]/30 rounded-full glass text-[var(--primary)]"
          >
            Open for 2026/2027 Opportunities
          </motion.span>
          <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
            Hi, I&apos;m <br />
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>
          <p className="text-lg md:text-2xl text-[var(--secondary)] max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            {personalInfo.headline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-10 py-5 bg-[var(--primary)] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-blue-500/40 transition-all hover:scale-[1.05] active:scale-95"
          >
            Explore My Work <ArrowRight size={20} />
          </a>
          
          <a
            href="#" 
            className="w-full sm:w-auto px-10 py-5 glass border border-[var(--border)] rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[var(--border)] transition-all hover:scale-[1.05] active:scale-95"
          >
            <FileDown size={20} /> Resume
          </a>

          <div className="flex items-center gap-6 px-6 py-5 rounded-2xl glass border border-[var(--border)]">
            <a href={personalInfo.github} target="_blank" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-all transform hover:scale-110">
              <Code2 size={24} />
            </a>
            <div className="w-[1px] h-6 bg-[var(--border)]" />
            <a href={personalInfo.linkedin} target="_blank" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-all transform hover:scale-110">
              <User size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

