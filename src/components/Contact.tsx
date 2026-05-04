"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/info";
import { Mail, Phone, User, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
                Let&apos;s build something <span className="gradient-text">meaningful.</span>
              </h2>
              <p className="text-xl text-[var(--secondary)] mb-12 leading-relaxed font-medium">
                I&apos;m currently looking for internships and full-time roles where I can apply my Java expertise and passion for AI. If you have a challenge for me, or just want to say hi, my inbox is always open.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Mail, label: "Email Me", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { icon: User, label: "LinkedIn", value: "Connect on Professional Network", href: personalInfo.linkedin },
                  { icon: MessageSquare, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                ].map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-6 p-6 rounded-[2rem] glass border border-[var(--border)] hover:border-[var(--primary)]/50 transition-all group"
                  >
                    <div className="p-4 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-300">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--primary)] font-black uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-lg font-bold tracking-tight">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="p-10 rounded-[3rem] glass border border-[var(--border)] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)]/5 rounded-full blur-3xl" />
              
              <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-[var(--secondary)] ml-1">Your Name</label>
                    <input type="text" placeholder="Who are you?" className="w-full px-6 py-4 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--border)] focus:border-[var(--primary)] outline-none transition-all font-medium text-lg" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-[var(--secondary)] ml-1">Email Address</label>
                    <input type="email" placeholder="Where can I reply?" className="w-full px-6 py-4 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--border)] focus:border-[var(--primary)] outline-none transition-all font-medium text-lg" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-[var(--secondary)] ml-1">The Message</label>
                  <textarea rows={5} placeholder="Tell me about your project or just say hi..." className="w-full px-6 py-4 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--border)] focus:border-[var(--primary)] outline-none transition-all font-medium text-lg resize-none"></textarea>
                </div>
                <button className="w-full py-5 bg-[var(--foreground)] text-[var(--background)] rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl">
                  Send Message <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

