import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col lg:flex-row border-border">
      {/* Left Rail - Desktop Only */}
      <aside className="hidden lg:flex w-20 flex-col items-center justify-between py-8 border-r border-border bg-black sticky top-0 h-screen z-50">
        <div className="w-8 h-8 border-2 border-accent flex items-center justify-center font-black text-xs">AFK</div>
        <div className="flex flex-col items-center gap-6">
          <div className="vertical-rl rotate-180 uppercase tracking-[0.3em] text-[10px] text-accent font-bold">Abu Fahim Khan Shantanu</div>
          <div className="vertical-rl rotate-180 uppercase tracking-[0.3em] text-[10px] text-text-dim">Portfolio MMXXIV</div>
        </div>
        <div className="w-[2px] h-16 bg-accent"></div>
      </aside>

      {/* Main Content Area */}
      <div className="hidden lg:flex flex-1 flex-col lg:flex-row">
        <div className="flex-1 border-r border-border">
          <Navbar />
          <div className="pt-20">
            <Hero />
            <About />
            <Projects />
          </div>
        </div>

        {/* Right Sidebar - Desktop Only */}
        <aside className="hidden lg:flex w-[340px] flex-col gap-12 p-10 bg-[#0d0d0d] border-l border-border sticky top-0 h-screen overflow-y-auto z-40">
          <Skills />
          <Experience />
          <Contact />
        </aside>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden flex flex-col">
        <Navbar />
        <div className="pt-[65px]">
          <Hero />
          <About />
          <div className="px-5 sm:px-8 py-12 space-y-12 border-t border-border">
            <Skills />
            <Experience />
            <Contact />
          </div>
          <Projects />
        </div>
      </div>

      <footer className="lg:hidden py-10 border-t border-border text-center text-text-dim text-[10px] uppercase tracking-[0.4em]">
        © {new Date().getFullYear()} Abu Fahim Khan Shantanu.
      </footer>
    </main>
  );
}
