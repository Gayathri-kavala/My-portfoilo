import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import GitHubStats from "@/components/GitHubStats";
import Skills from "@/components/Skills";
import FutureProjects from "@/components/FutureProjects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <GitHubStats />
      <Skills />
      <FutureProjects />
      <Contact />
      
      <footer className="py-8 text-center text-sm text-[var(--secondary)] border-t border-[var(--border)] glass">
        <p>© {new Date().getFullYear()} K Gayathri. Built with Next.js, Tailwind & Framer Motion.</p>
      </footer>
    </main>
  );
}

