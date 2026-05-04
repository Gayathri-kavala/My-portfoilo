"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/info";
import { ExternalLink, Code2, CheckCircle2, AlertCircle, Filter } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
          <p className="text-[var(--secondary)] max-w-2xl mx-auto text-lg">
            Transforming academic exercises into high-impact software solutions with clean architecture and robust logic.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                filter === cat 
                ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-lg shadow-blue-500/25" 
                : "glass border-[var(--border)] hover:border-[var(--primary)]/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group p-8 rounded-3xl glass border border-[var(--border)] hover:border-[var(--primary)]/30 transition-all hover:shadow-2xl hover:shadow-blue-500/5"
              >
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="lg:w-1/2 space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded-md bg-[var(--primary)]/10 text-[var(--primary)] text-[10px] font-bold uppercase tracking-wider">
                          {project.category}
                        </span>
                        <h3 className="text-sm font-semibold text-[var(--secondary)] uppercase tracking-wider">{project.subtitle}</h3>
                      </div>
                      <h4 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-[var(--primary)] transition-colors">{project.title}</h4>
                      <p className="text-[var(--secondary)] leading-relaxed text-lg">{project.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="px-3 py-1 text-xs font-medium glass border border-[var(--border)] text-[var(--foreground)] rounded-lg">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[var(--border)]/50">
                      <div className="flex items-start gap-3">
                        <div className="p-1 rounded-md bg-red-500/10 mt-1">
                          <AlertCircle size={16} className="text-red-500 shrink-0" />
                        </div>
                        <p className="text-sm"><strong className="text-[var(--foreground)]">The Challenge:</strong> <span className="text-[var(--secondary)]">{project.problem}</span></p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="p-1 rounded-md bg-green-500/10 mt-1">
                          <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                        </div>
                        <p className="text-sm"><strong className="text-[var(--foreground)]">The Result:</strong> <span className="text-[var(--secondary)]">{project.learnings}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-1/2 flex flex-col justify-between gap-6">
                    <div className="relative aspect-video rounded-2xl overflow-hidden glass border border-[var(--border)] bg-gradient-to-br from-blue-500/5 to-purple-500/5 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
                       <Code2 size={64} className="text-[var(--primary)] opacity-20 group-hover:opacity-40 transition-opacity" />
                       <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 to-transparent flex items-end p-6">
                          <p className="text-sm italic text-[var(--secondary)] line-clamp-2">
                            &quot;{project.challenges}&quot;
                          </p>
                       </div>
                    </div>

                    <div className="flex gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        className="flex-1 py-4 px-6 bg-[var(--foreground)] text-[var(--background)] rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-black/10 dark:shadow-white/5"
                      >
                        <Code2 size={18} /> View Case Study
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

