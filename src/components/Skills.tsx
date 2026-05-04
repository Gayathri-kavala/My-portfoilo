"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/info";
import { Code, Terminal, Database, Cpu } from "lucide-react";

export default function Skills() {
  const categoryIcons = {
    programming: <Code size={20} />,
    tools: <Terminal size={20} />,
    concepts: <Cpu size={20} />,
    databases: <Database size={20} />,
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    show: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <section id="skills" className="section-padding bg-[var(--card-bg)]/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">Technical <span className="gradient-text">Core</span></h2>
          <p className="text-[var(--secondary)] max-w-2xl mx-auto text-lg font-medium">
            Bridging the gap between theoretical computer science and modern software engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-8 rounded-[2.5rem] glass border border-[var(--border)] relative group hover:border-[var(--primary)]/50 transition-colors duration-500"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[var(--primary)]/10 text-[var(--primary)] rounded-2xl group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-500 shadow-lg shadow-blue-500/10">
                   {(categoryIcons as any)[category] || <Code size={20} />}
                </div>
                <h3 className="text-lg font-black capitalize tracking-tighter">{category}</h3>
              </div>
              
              <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                className="flex flex-wrap gap-2"
              >
                {items.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={item}
                    className="px-4 py-2 text-sm font-bold bg-[var(--foreground)]/5 rounded-xl border border-[var(--border)] hover:bg-[var(--primary)]/5 hover:border-[var(--primary)]/30 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
              
              {/* Decorative background element */}
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-[var(--primary)]/5 rounded-full blur-3xl group-hover:bg-[var(--primary)]/10 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

