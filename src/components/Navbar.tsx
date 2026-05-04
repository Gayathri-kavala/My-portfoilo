"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Code2, User, Mail, FileDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/info";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Future", href: "#upcoming" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "py-4" : "py-6"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`glass border border-[var(--border)] rounded-2xl px-6 flex justify-between h-16 items-center shadow-xl shadow-black/5 transition-all duration-300 ${scrolled ? "bg-white/80 dark:bg-black/80" : "bg-white/40 dark:bg-black/40"}`}>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 font-bold text-xl cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="p-2 bg-[var(--primary)] text-white rounded-lg group-hover:rotate-12 transition-transform">
              <Code2 size={20} />
            </div>
            <span className="hidden sm:inline-block tracking-tighter uppercase font-black text-sm">GAYATHRI.K</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[var(--primary)]/10 hover:text-[var(--primary)] transition-all"
              >
                {link.name}
              </a>
            ))}
            
            <div className="w-[1px] h-6 bg-[var(--border)] mx-4" />

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl hover:bg-[var(--border)] transition-colors text-[var(--secondary)] hover:text-[var(--primary)]"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <a
              href="#"
              className="ml-4 px-5 py-2.5 bg-[var(--foreground)] text-[var(--background)] rounded-xl text-sm font-bold hover:scale-[1.05] active:scale-95 transition-all flex items-center gap-2"
            >
              <FileDown size={16} /> Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl hover:bg-[var(--border)] transition-colors"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl hover:bg-[var(--border)] transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-2 md:hidden"
          >
            <div className="glass border border-[var(--border)] rounded-2xl p-4 space-y-2 shadow-2xl">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-base font-bold px-4 py-3 rounded-xl hover:bg-[var(--primary)]/10 hover:text-[var(--primary)] transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-[var(--border)]">
                <a
                  href="#"
                  className="w-full py-4 bg-[var(--primary)] text-white rounded-xl text-center font-bold flex items-center justify-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FileDown size={18} /> Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

