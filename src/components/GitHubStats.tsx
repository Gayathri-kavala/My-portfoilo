"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/info";

export default function GitHubStats() {
  const username = personalInfo.github.split("/").pop();

  return (
    <section className="section-padding bg-[var(--card-bg)]/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Source <span className="gradient-text">Contribution</span></h2>
          <p className="text-[var(--secondary)] max-w-2xl mx-auto">
            My journey in code is transparent. Here&apos;s a snapshot of my consistency and technical reach on GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="rounded-3xl overflow-hidden glass border border-[var(--border)] p-4 flex justify-center"
          >
            <img 
              src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&title_color=3b82f6&text_color=94a3b8&icon_color=3b82f6&hide_border=true`}
              alt="GitHub Stats"
              className="w-full max-w-md"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="rounded-3xl overflow-hidden glass border border-[var(--border)] p-4 flex justify-center"
          >
            <img 
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&title_color=3b82f6&text_color=94a3b8&hide_border=true`}
              alt="Top Languages"
              className="w-full max-w-md"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-3xl overflow-hidden glass border border-[var(--border)] p-4 flex justify-center"
        >
          <img 
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=transparent&hide_border=true&stroke=3b82f6&ring=3b82f6&fire=3b82f6&currStreakLabel=3b82f6`}
            alt="GitHub Streak"
            className="w-full max-w-4xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
