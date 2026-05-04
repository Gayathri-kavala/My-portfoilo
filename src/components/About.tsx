"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/info";
import { User, GraduationCap, Code2, Rocket } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: GraduationCap, text: "3rd Year Engineering Student" },
    { icon: Code2, text: "Java & DSA Specialist" },
    { icon: Rocket, text: "Full-Stack Enthusiast" },
  ];

  return (
    <section id="about" className="section-padding bg-[var(--card-bg)]/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-full lg:w-1/3 aspect-square rounded-3xl glass border border-[var(--border)] overflow-hidden relative"
          >
            {/* Using a placeholder gradient as profile image */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
              <User size={80} className="text-[var(--primary)] opacity-50" />
            </div>
          </motion.div>

          <div className="w-full lg:w-2/3">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              The Human Behind the <span className="gradient-text">Code</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-lg text-[var(--secondary)] mb-8 leading-relaxed"
            >
              {personalInfo.about}
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl glass border border-[var(--border)] flex items-center gap-3"
                >
                  <item.icon size={20} className="text-[var(--primary)]" />
                  <span className="text-sm font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
