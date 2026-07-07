import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Expertise from '@/components/Expertise';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Expertise />
      <Contact />
      <footer className="text-center py-8 border-t border-[#0a0c10]">
        <p className="text-xs text-[#64748b] font-mono">
          © {new Date().getFullYear()} {' '}
          <span className="text-[#99ff00]">Amanuel Getachew</span>
        </p>
      </footer>
    </main>
  );
}
